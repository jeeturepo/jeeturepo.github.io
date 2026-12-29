# Runs a learner's program inside Pyodide and checks it. Talks to the page through
# two functions the worker provides: kit_emit(text) and kit_need(prompt).
import ast, builtins, copy, io, json, math, os, random, re, shutil, sys, tempfile, time, traceback, types

import js

FILE = "your code"
MAX_OUT = 30000
MAX_EVENTS = 12000
MAX_SECONDS = 10  # of work, not counting sleep
sys.setrecursionlimit(320)


class NeedInput(BaseException):
    pass


class StopRun(Exception):
    """A limit was reached. Shown to the learner as a plain message."""


class CheckFail(Exception):
    pass


# ---------------------------------------------------------------- one run

class Run:
    """State for a single execution of a program."""
    def __init__(self, inputs=(), world=None, live=False, seed=None, tail=""):
        self.inputs, self.used = list(inputs), 0
        self.live, self.seed, self.tail = live, seed, tail
        self.chunks, self.size, self.pending, self.last = [], 0, [], 0.0
        self.waiting = False
        self.events = []
        self.world = World(world) if world else None
        self.pens = 0
        self.segs, self.starts, self.first, self.end = 0, set(), None, (0.0, 0.0)
        self.error, self.ns, self.files = None, {}, {}

    # output
    def write(self, s):
        if self.waiting:
            raise NeedInput()
        s = str(s)
        self.size += len(s)
        self.chunks.append(s)
        if self.live:
            self.pending.append(s)
            now = time.monotonic()
            if self.used >= len(self.inputs) and (len(self.chunks) < 60 or now - self.last > 0.05):
                self.push(now)
        if self.size > MAX_OUT:
            raise StopRun("That's a huge amount of printing, so I stopped it. Is there a loop that never ends?")
        return len(s)

    def push(self, now=None):
        if self.live and self.pending:
            js.kit_emit("".join(self.pending))
            self.pending.clear()
            self.last = now or time.monotonic()

    def flush(self):
        pass

    def event(self, *e):
        if any(isinstance(v, float) and not math.isfinite(v) for v in e):
            raise ValueError("that number is too big to draw")
        self.events.append(e)
        if len(self.events) > MAX_EVENTS:
            raise StopRun("That's a lot of moves, so I stopped it. Is there a loop that never ends?")

    @property
    def out(self):
        return "".join(self.chunks)

    @property
    def lines(self):
        ls = [l.rstrip() for l in self.out.split("\n")]
        while ls and not ls[-1]:
            ls.pop()
        return ls

    @property
    def segments(self):
        return self.segs

    @property
    def closed(self):
        return self.first is not None and math.dist(self.first, self.end) < 0.5


NOW = None  # the active Run


class Out(io.TextIOBase):
    def write(self, s):
        return NOW.write(s) if NOW else len(s)

    def flush(self):
        pass


def kit_input(prompt=""):
    r = NOW
    r.write(str(prompt))
    if r.used < len(r.inputs):
        val = r.inputs[r.used]
        r.used += 1
        r.write(val + "\n")
        return val
    r.waiting = True
    r.push()
    if r.live:
        js.kit_need()
    raise NeedInput()


def kit_sleep(seconds):
    if seconds < 0:
        raise ValueError("sleep length must be non-negative")
    r = NOW
    # When we replay a program after an answer, skip the waits already seen.
    if r and r.live and r.used >= len(r.inputs):
        r.push()
        seconds = min(seconds, 30)
        js.kit_pause(seconds)
        end = time.monotonic() + seconds
        while time.monotonic() < end:
            pass


builtins.input = kit_input
time.sleep = kit_sleep
sys.stdout = Out()
sys.stderr = Out()


# ---------------------------------------------------------------- robot

DIRS = [(1, 0), (0, 1), (-1, 0), (0, -1)]
NAMES = ["east", "south", "west", "north"]
COLOURS = {"r": "red", "b": "blue", "g": "green"}


class World:
    def __init__(self, text):
        self.grid = [list(l) for l in text.strip("\n").split("\n")]
        w = max(map(len, self.grid))
        self.bolts, self.goal, self.tiles = set(), None, {}
        self.x = self.y = self.d = 0
        self.moves = self.actions = 0
        for y, row in enumerate(self.grid):
            row += ["#"] * (w - len(row))
            for x, c in enumerate(row):
                if c in ">v<^":
                    self.x, self.y, self.d = x, y, ">v<^".index(c)
                elif c == "*":
                    self.bolts.add((x, y))
                elif c == "G":
                    self.goal = (x, y)
                elif c in COLOURS:
                    self.tiles[x, y] = COLOURS[c]
        self.start = (self.x, self.y)

    at_goal = property(lambda s: (s.x, s.y) == s.goal)
    at_start = property(lambda s: (s.x, s.y) == s.start)
    bolts_left = property(lambda s: len(s.bolts))
    colour = property(lambda s: s.tiles.get((s.x, s.y), "none"))
    facing = property(lambda s: NAMES[s.d])

    def wall(self, x, y):
        return self.grid[y][x] == "#"

    def ahead(self):
        dx, dy = DIRS[self.d]
        n, x, y = 0, self.x + dx, self.y + dy
        while not self.wall(x, y):
            n, x, y = n + 1, x + dx, y + dy
        return n


class RobotCrash(Exception):
    pass


PLAIN = "############\n#..........#\n#..........#\n#..........#\n#>.........#\n#..........#\n############"


def bot():
    r = NOW
    if r.world is None:
        r.world = World(PLAIN)
        r.event("map", PLAIN)
    r.world.actions += 1
    if r.world.actions > 4000:
        raise StopRun("The robot's battery ran out after 4000 actions. Is there a loop that never ends?")
    return r.world


def make_robot():
    m = types.ModuleType("robot")

    def forward(squares=1):
        """Drive forward. Stops with an error if there is a wall."""
        w = bot()
        if not isinstance(squares, int):
            raise TypeError(f"robot.forward needs a whole number, not {squares!r}")
        if squares < 0:
            raise ValueError("robot.forward can't go backwards. Turn round first, or use robot.back()")
        _go(w, squares, 1)

    def back(squares=1):
        """Reverse without turning."""
        w = bot()
        if not isinstance(squares, int):
            raise TypeError(f"robot.back needs a whole number, not {squares!r}")
        _go(w, squares, -1)

    def _go(w, n, sign):
        dx, dy = DIRS[w.d]
        for _ in range(n):
            x, y = w.x + dx * sign, w.y + dy * sign
            if w.wall(x, y):
                NOW.event("crash")
                raise RobotCrash("The robot bumped into a wall.")
            w.x, w.y = x, y
            w.moves += 1
            NOW.event("go", x, y)

    def face(dx, dy):
        """Turn to face right (1, 0), down (0, 1), left (-1, 0) or up (0, -1)."""
        w = bot()
        if (dx, dy) not in DIRS:
            raise ValueError(f"robot.face needs (1, 0), (0, 1), (-1, 0) or (0, -1), not ({dx}, {dy})")
        turn = (DIRS.index((dx, dy)) - w.d) % 4
        for _ in range(1 if turn == 3 else turn):
            left() if turn == 3 else right()

    def left():
        """Turn left on the spot."""
        w = bot()
        w.d = (w.d - 1) % 4
        NOW.event("turn", -1)

    def right():
        """Turn right on the spot."""
        w = bot()
        w.d = (w.d + 1) % 4
        NOW.event("turn", 1)

    def distance():
        """How many clear squares are ahead."""
        n = bot().ahead()
        NOW.event("look", n)
        return n

    def colour():
        """The colour of the floor here, or 'none'."""
        return bot().colour

    def at_goal():
        """True when the robot is on the flag."""
        return bot().at_goal

    def on_bolt():
        """True when there is a bolt here."""
        w = bot()
        return (w.x, w.y) in w.bolts

    def pick_up():
        """Pick up the bolt here."""
        w = bot()
        if (w.x, w.y) not in w.bolts:
            raise RobotCrash("There's no bolt here to pick up.")
        w.bolts.discard((w.x, w.y))
        NOW.event("pick", w.x, w.y)

    def say(*words):
        """Show a speech bubble."""
        bot()
        NOW.event("say", " ".join(map(str, words))[:60])

    for f in (forward, back, face, left, right, distance, colour, at_goal, on_bolt, pick_up, say):
        setattr(m, f.__name__, f)
    m.color, m.turn_left, m.turn_right, m.pickup = colour, left, right, pick_up
    return m


# ---------------------------------------------------------------- turtle

def css(*c):
    if len(c) == 1:
        c = c[0]
    if isinstance(c, str):
        return c.replace(" ", "")
    k = 255 if all(v <= 1 for v in c) else 1
    return "rgb(%d,%d,%d)" % tuple(int(v * k) for v in c)


class Turtle:
    def __init__(self, shape="turtle", visible=True, **_):
        NOW.pens += 1
        self._id = NOW.pens
        self._x = self._y = self._h = 0.0
        self._down, self._size, self._pen, self._fill = True, 2, "black", "black"
        self._poly = None
        self._shown = visible
        self._pos()

    def _pos(self):
        NOW.event("t", self._id, self._x, self._y, self._h, self._shown, self._pen)

    def _to(self, x, y):
        r = NOW
        if self._down:
            if r.first is None:
                r.first = (self._x, self._y)
            r.segs += 1
            r.event("line", self._x, self._y, x, y, self._pen, self._size, self._id, self._h)
            r.end = (x, y)
        self._x, self._y = float(x), float(y)
        if not self._down:
            self._pos()
        if self._poly is not None:
            self._poly.append((self._x, self._y))

    def _step(self, d):
        a = math.radians(self._h)
        self._to(self._x + d * math.cos(a), self._y + d * math.sin(a))

    def _mark(self):
        if self._down:
            NOW.starts.add(round(self._h % 360, 1) % 360)

    def forward(self, d):
        self._mark(); self._step(d)

    def back(self, d):
        self._mark(); self._step(-d)

    def left(self, a):
        self._h = (self._h + a) % 360; self._pos()

    def right(self, a):
        self.left(-a)

    def goto(self, x, y=None):
        if y is None:
            x, y = x
        self._mark(); self._to(x, y)

    def setx(self, x): self.goto(x, self._y)
    def sety(self, y): self.goto(self._x, y)

    def setheading(self, a):
        self._h = a % 360; self._pos()

    def home(self):
        self.goto(0, 0); self.setheading(0)

    def circle(self, radius, extent=360, steps=None):
        self._mark()
        n = steps or max(8, min(60, int(abs(extent) / 360 * (10 + abs(radius) ** 0.5 * 3))))
        a = extent / n * (1 if radius >= 0 else -1)
        step = 2 * abs(radius) * math.sin(math.radians(abs(extent) / n / 2))
        if extent < 0:
            step, a = -step, -a
            a = -a
        self._h += a / 2
        for _ in range(n):
            self._step(step)
            self._h += a
        self._h = (self._h - a / 2) % 360
        self._pos()

    def dot(self, size=None, *colour):
        NOW.event("dot", self._x, self._y, size or max(self._size + 4, self._size * 2), css(*colour) if colour else self._pen)

    def stamp(self):
        NOW.event("stamp", self._x, self._y, self._h, self._pen)

    def write(self, text, move=False, align="left", font=("Arial", 14, "normal")):
        NOW.event("text", self._x, self._y, str(text), self._pen, align, font[1] if len(font) > 1 else 14)

    def penup(self): self._down = False
    def pendown(self): self._down = True
    def isdown(self): return self._down

    def pensize(self, w=None):
        if w is None:
            return self._size
        self._size = w

    def color(self, *c):
        if not c:
            return self._pen, self._fill
        if len(c) == 2:
            self._pen, self._fill = css(c[0]), css(c[1])
        else:
            self._pen = self._fill = css(*c)

    def pencolor(self, *c):
        if not c:
            return self._pen
        self._pen = css(*c)

    def fillcolor(self, *c):
        if not c:
            return self._fill
        self._fill = css(*c)

    def begin_fill(self): self._poly = [(self._x, self._y)]

    def end_fill(self):
        if self._poly and len(self._poly) > 2:
            NOW.event("fill", [list(p) for p in self._poly], self._fill)
        self._poly = None

    def hideturtle(self): self._shown = False; self._pos()
    def showturtle(self): self._shown = True; self._pos()
    def isvisible(self): return self._shown
    def shape(self, *_): return "turtle"
    def shapesize(self, *_, **__): pass
    def speed(self, *_): return 0
    def xcor(self): return self._x
    def ycor(self): return self._y
    def position(self): return (self._x, self._y)
    def heading(self): return self._h

    def distance(self, x, y=None):
        if isinstance(x, Turtle):
            x, y = x._x, x._y
        elif y is None:
            x, y = x
        return math.dist((self._x, self._y), (x, y))

    def towards(self, x, y=None):
        if y is None:
            x, y = x
        return math.degrees(math.atan2(y - self._y, x - self._x)) % 360

    def clear(self): NOW.event("clear")
    def reset(self): NOW.event("clear"); self.penup(); self.home(); self.pendown()

    fd, bk, backward, lt, rt = forward, back, back, left, right
    seth, setpos, setposition = setheading, goto, goto
    pu, up, pd, down, width = penup, penup, pendown, pendown, pensize
    ht, st, pos, turtlesize = hideturtle, showturtle, position, shapesize


class Screen:
    def bgcolor(self, *c):
        if c:
            NOW.event("bg", css(*c))

    def title(self, *_): pass
    def setup(self, *_, **__): pass
    def colormode(self, *_): pass
    def tracer(self, *_): pass
    def update(self): pass
    def mainloop(self): pass
    def exitonclick(self): pass
    def bye(self): pass


def make_turtle():
    m = types.ModuleType("turtle")
    m.Turtle = m.Pen = m.RawTurtle = Turtle
    m.Screen = Screen
    shared = {}

    def forward_to(name):
        def f(*a, **k):
            if "t" not in shared:
                shared["t"] = Turtle()
            return getattr(shared["t"], name)(*a, **k)
        f.__name__ = name
        return f

    for n in dir(Turtle):
        if not n.startswith("_"):
            setattr(m, n, forward_to(n))
    s = Screen()
    for n in dir(Screen):
        if not n.startswith("_"):
            setattr(m, n, getattr(s, n))
    m.done = s.mainloop

    def missing(name):
        if name.startswith("__"):
            raise AttributeError(name)
        raise AttributeError(f"turtle.{name} isn't in this kit's turtle. Most drawing commands are.")
    m.__getattr__ = missing
    return m


# ---------------------------------------------------------------- running

HOME = os.path.join(tempfile.gettempdir(), "my-files")  # the learner's files, kept between runs
BEFORE = HOME + "-before"  # a copy of them from when the program first started


def read_files(folder):
    found = {}
    for name in os.listdir(folder):
        path = os.path.join(folder, name)
        if os.path.isfile(path) and os.path.getsize(path) < 1_000_000:
            with open(path, "rb") as f:
                found[name] = f.read()
    return found


def live_folder(first):
    """A program that asks for input is run again from the top, so its files must go back too."""
    os.makedirs(HOME, exist_ok=True)
    if first:
        shutil.rmtree(BEFORE, ignore_errors=True)
        shutil.copytree(HOME, BEFORE)
    else:
        shutil.rmtree(HOME, ignore_errors=True)
        shutil.copytree(BEFORE, HOME)
    return HOME


def execute(src, r):
    """Runs a program in its own folder: the learner's, or an empty one for a check."""
    folder = live_folder(not r.inputs) if r.live else tempfile.mkdtemp()
    came_from = os.getcwd()
    os.chdir(folder)
    try:
        return execute_here(src, r)
    finally:
        r.files = {k: v.decode("utf-8", "replace") for k, v in read_files(folder).items()}
        os.chdir(came_from)
        if not r.live:
            shutil.rmtree(folder, ignore_errors=True)


builtins._kit_tick = [].clear


def stoppable(src):
    """Pyodide looks at the clock when a loop goes round or a built-in is called, but not when one Python
    function calls another. So every function starts with a call that does nothing."""
    tree = ast.parse(src, FILE)
    for d in [n for n in ast.walk(tree) if isinstance(n, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda))]:
        tick = ast.parse("(_kit_tick(), 0)[1]").body[0]
        for n in ast.walk(tick):
            if hasattr(n, "lineno"):
                n.lineno = n.end_lineno = d.lineno
        if isinstance(d, ast.Lambda):
            tick.value.value.elts[1] = d.body
            d.body = tick.value
        else:
            tick.value = tick.value.value.elts[0]
            d.body.insert(0 if ast.get_docstring(d, clean=False) is None else 1, tick)
    return tree


def execute_here(src, r):
    global NOW
    before = NOW
    NOW = r
    sys.modules["robot"], sys.modules["turtle"] = make_robot(), make_turtle()
    if r.seed is not None:
        random.seed(r.seed)
    keep = {k: getattr(random, k) for k in ("randint", "choice", "shuffle", "random")}
    r.ns = {"__name__": "__main__", "__builtins__": builtins}
    try:
        code = compile(stoppable(src + ("\n" + r.tail if r.tail else "")), FILE, "exec")
        js.kit_limit(MAX_SECONDS)
        exec(code, r.ns)
    except NeedInput:
        pass
    except SystemExit:
        pass
    except BaseException as e:
        js.kit_limit(0)
        r.error = explain(e, src)
    finally:
        js.kit_limit(0)
        for k, v in keep.items():
            setattr(random, k, v)
        r.push()
        NOW = before
    return r


def suggest(name, options):
    import difflib
    m = difflib.get_close_matches(name, [o for o in options if not o.startswith("_")], 1, 0.7)
    return m[0] if m else None


def explain(e, src):
    """Turn an exception into {line, raw, help}."""
    kind, msg = type(e).__name__, str(e)
    line = None
    if isinstance(e, SyntaxError):
        line = e.lineno
        msg = e.msg or ""
    else:
        for f, n in traceback.walk_tb(e.__traceback__):
            if f.f_code.co_filename == FILE:
                line = n
    raw = f"{kind}: {msg}" if msg else kind
    if isinstance(e, KeyboardInterrupt):
        return dict(line=line, raw="", help="This went on and on, so I stopped it. Is there a loop or a list that never ends?")
    if isinstance(e, StopRun):
        return dict(line=None, raw="", help=msg)
    if isinstance(e, RobotCrash):
        return dict(line=line, raw="", help=msg)
    if isinstance(e, MemoryError):
        return dict(line=line, raw=raw, help="The program filled up all the memory. Is there a list that never stops growing?")
    h = ""
    low = msg.lower()
    if isinstance(e, TabError) or "unindent" in low:
        h = "The spaces at the start of this line don't match the lines around it. Line them up."
    elif isinstance(e, IndentationError):
        h = ("The line before this ends with a colon, so this line needs to be pushed in with Tab."
             if "expected an indented" in low else
             "This line has extra spaces at the start. Take them away.")
    elif isinstance(e, SyntaxError):
        words = (src.split("\n")[line - 1] if line and line <= src.count("\n") + 1 else "").split()
        first = words[0].rstrip(":") if words else ""
        if first == "else" and words[1:2] == ["if"]:
            h = "In Python, else if is one short word: elif."
        elif first != first.lower() and first.lower() in ("if", "for", "while", "else", "elif", "def", "class", "return", "import", "print", "try"):
            h = f"Python cares about capital letters. Write {first.lower()}, not {first}."
        elif "missing parentheses" in low:
            h = "print needs brackets round what you want to show, like print(\"hello\")."
        elif "expected ':'" in low:
            h = "A colon : is missing at the end of this line."
        elif "never closed" in low:
            h = "A bracket was opened on this line but never closed."
        elif "unterminated" in low:
            h = "A piece of text is missing its closing quote."
        elif "unmatched" in low or "does not match" in low:
            h = "There's a closing bracket that doesn't fit an opening one."
        elif "maybe you meant '=='" in low or "cannot assign" in low:
            h = "One = stores a value. To compare two things, use ==."
        elif "forgot a comma" in low:
            h = "Something is missing here. Often it's a comma."
        else:
            h = "Python can't read this line. Look for a missing bracket, quote, comma or colon, here or on the line above."
    elif isinstance(e, NameError):
        n = getattr(e, "name", None) or (msg.split("'")[1] if "'" in msg else "that")
        frame_names = set()
        if NOW:
            frame_names |= set(NOW.ns)
        s = suggest(n, frame_names | set(dir(builtins)))
        if isinstance(e, UnboundLocalError):
            h = f"Inside this function, {n} is used before it has a value. Give it as an input, or set it first."
        elif s:
            h = f"Python doesn't know the name {n}. Did you mean {s}?"
        else:
            h = f"Python doesn't know the name {n}. If it's text, it needs quotes. If it's a variable, make it first."
    elif isinstance(e, FileNotFoundError):
        h = f"There's no file called {os.path.basename(str(e.filename))}. Check the name, or make the file first."
    elif isinstance(e, StopIteration):
        h = "next() asked for another value, but the generator has finished."
    elif isinstance(e, ZeroDivisionError):
        h = "You can't divide by zero. Check for 0 before you divide."
    elif isinstance(e, IndexError):
        h = "That position isn't in the list. Remember that counting starts at 0, so the last one is the length minus 1."
    elif isinstance(e, KeyError):
        h = f"The dictionary has no key {msg}. Check the spelling, or use .get()."
    elif isinstance(e, ModuleNotFoundError):
        h = "That module isn't in this kit. Python's own modules, plus robot and turtle, work."
    elif isinstance(e, TypeError):
        if "concatenate" in low or "unsupported operand" in low:
            h = "You're mixing types that don't go together, like text and a number. Use int() or str(), or an f-string."
        elif "positional argument" in low:
            h = "The number of inputs in the brackets doesn't match what the function asks for."
        elif "not callable" in low:
            h = "You put ( ) after something that isn't a function. Did you use a function's name for a variable?"
        elif "nonetype" in low:
            h = "One of these is None. Often that means a function forgot to return something."
        else:
            h = "Something here is the wrong type for the job."
    elif isinstance(e, ValueError):
        h = ("That text can't be turned into a number." if "invalid literal" in low or "could not convert" in low
             else "The type is right, but the value doesn't work here.")
    elif isinstance(e, AttributeError):
        s = getattr(e, "name", None)
        obj = getattr(e, "obj", None)
        near = suggest(s, dir(obj)) if s and obj is not None else None
        h = f"There's no {s} on this. Did you mean {near}?" if near else "This kind of thing doesn't have that ability. Check the name after the dot."
    elif isinstance(e, RecursionError):
        h = "A function kept calling itself and never stopped. It needs an if that ends it."
    elif isinstance(e, AssertionError):
        h = "This assert is not true yet. That's a test telling you what to fix."
    return dict(line=line, raw=raw, help=h)


# ---------------------------------------------------------------- checking

def check_step(src, r, check, world):
    """Runs the step's check. Returns None if it passes, or a message."""
    global NOW
    try:
        tree = ast.parse(src)
    except SyntaxError:
        return "The code has a mistake in it."

    def need(ok, message):
        if not ok:
            raise CheckFail(message)

    def run_src(s, *inputs, world=world, tail=""):
        return execute(s, Run(inputs, world, seed=7, tail=tail))

    def run(*inputs):
        x = run_src(src, *inputs)
        if x.waiting:
            raise CheckFail(f"I typed {', '.join(inputs) or 'nothing'} and your program asked for more.")
        if x.error:
            x.chunks.append("\n(crashed: " + (x.error["raw"] or x.error["help"]) + ")")
        if not x.lines:
            x.chunks.append("(nothing)")
        return x

    code = ast.unparse(tree)  # the program without its comments

    def numbers(text):
        return [float(n) for n in re.findall(r"-?\d+(?:\.\d+)?", text)]

    def with_values(**values):
        """Runs the program with some of its starting variables set to other values."""
        t, left = ast.parse(src), dict(values)
        for n in t.body:
            if (isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Tuple) and isinstance(n.value, ast.Tuple)
                    and len(n.targets[0].elts) == len(n.value.elts)):  # a, b = 1, 2
                for i, name in enumerate(n.targets[0].elts):
                    if getattr(name, "id", None) in left:
                        n.value.elts[i] = ast.parse(repr(left.pop(name.id)), mode="eval").body
            elif isinstance(n, ast.Assign) and len(n.targets) == 1 and getattr(n.targets[0], "id", None) in left:
                n.value = ast.parse(repr(left.pop(n.targets[0].id)), mode="eval").body
        if left:
            raise CheckFail(f"Keep a line near the top that sets {next(iter(left))}, so I can try other values.")
        x = run_src(ast.unparse(ast.fix_missing_locations(t)))
        if x.error:
            raise CheckFail(f"I tried {', '.join(f'{k} = {v!r}' for k, v in values.items())} and it crashed. {x.error['raw'] or x.error['help']}")
        return x

    harmless = {"abs", "dict", "enumerate", "float", "int", "len", "list", "max", "min", "range", "set", "sorted", "str", "sum", "tuple", "zip"}

    def parts_only():
        keep, made, gone = [], set(), set()  # gone: names that only lines left out have made
        for n in tree.body:
            names = [c for c in ast.walk(n) if isinstance(c, ast.Name)]
            stored = {c.id for c in names if isinstance(c.ctx, ast.Store)}
            if isinstance(n, (ast.Import, ast.ImportFrom, ast.FunctionDef, ast.ClassDef)):
                keep.append(n)
            elif (isinstance(n, ast.Assign) and not {c.id for c in names} & gone
                    and all(getattr(c.func, "id", None) in harmless for c in ast.walk(n) if isinstance(c, ast.Call))):
                keep.append(n)
                made |= stored
            else:
                gone |= stored - made
        return "\n".join(ast.unparse(n) for n in keep)

    def run_world(m, extra=None):
        return run_src(parts_only() + "\n" + extra if extra else src, world=m)

    def fn(name):
        if name not in r.ns:
            raise CheckFail(f"I can't find {name}. Check the name is exactly right.")
        return r.ns[name]

    def guarded(f, a, seconds=None):
        global NOW
        a = copy.deepcopy(a)
        before, NOW = NOW, Run(world=world)
        try:
            js.kit_limit(seconds or MAX_SECONDS)
            began = time.monotonic()
            v = f(*a)
            js.kit_limit(0)
            if seconds and time.monotonic() - began > seconds:
                raise KeyboardInterrupt
            return v, NOW.out
        except NeedInput:
            raise CheckFail("Your function asked for input. It should use what's in the brackets instead.")
        except CheckFail:
            raise
        except KeyboardInterrupt:
            js.kit_limit(0)
            if seconds:
                raise CheckFail("The answers are right for small ones, but on a big one it's too slow. Which work is done again and again?")
            raise CheckFail(f"{getattr(f, '__name__', 'It')}({', '.join(map(repr, a))}) never finished. Is there a loop that never ends?")
        except Exception as e:
            x = explain(e, src)
            name = getattr(f, "__name__", "It")
            raise CheckFail(f"{name}({', '.join(map(repr, a))}) crashed. {x['raw'] or x['help']}")
        finally:
            js.kit_limit(0)
            NOW = before

    def fast(f, *a, seconds=1):
        """Calls a function with a big input. Too slow is a fail."""
        try:
            return guarded(f, a, seconds)[0]
        except CheckFail as e:
            text = str(e)  # don't show thousands of numbers
            raise CheckFail(text if len(text) < 300 else "On a big one it crashed. " + text.rsplit(") crashed. ", 1)[-1])

    def parts(*names):
        """The learner's imports, functions and classes, without the lines that use them."""
        for name in names:
            fn(name)
        return parts_only()

    def take(values, most):
        """The first few values of a generator, however long it is."""
        got = []
        try:
            js.kit_limit(MAX_SECONDS)
            for v in values:
                got.append(v)
                if len(got) >= most:
                    break
        except KeyboardInterrupt:
            raise CheckFail("Your generator never gave its next value. Is there a loop with no yield?")
        except Exception as e:
            raise CheckFail(f"Your generator crashed. {explain(e, src)['raw']}")
        finally:
            js.kit_limit(0)
        return got

    def def_src(name):
        for n in ast.walk(tree):
            if isinstance(n, ast.FunctionDef) and n.name == name:
                return ast.unparse(n)
        raise CheckFail(f"I can't find a function called {name}.")

    env = dict(
        need=need, re=re, fast=fast, parts=parts, take=take, run=run, run_src=run_src, run_world=run_world, fn=fn, def_src=def_src,
        call=lambda f, *a: guarded(f, a)[0], shown=lambda f, *a: guarded(f, a)[1],
        has=lambda *k: any(type(n).__name__ in k for n in ast.walk(tree)),
        calls=lambda *k: any(isinstance(n, ast.Call) and (getattr(n.func, "id", None) in k or getattr(n.func, "attr", None) in k)
                             for n in ast.walk(tree)),
        code=code, numbers=numbers, with_values=with_values, out=r.out, lines=r.lines, ns=r.ns, src=src, world=r.world, segments=r.segs, closed=r.closed, headings=r.starts,
    )
    try:
        exec(compile(check, "check", "exec"), env)
    except CheckFail as e:
        return str(e)
    except AttributeError as e:
        thing = e.obj.__name__ if isinstance(e.obj, type) else type(e.obj).__name__
        return f"Not quite yet. I looked for {e.name} in {thing} and it isn't there."
    except KeyError as e:
        return f"Not quite yet. I looked for {e} and couldn't find it."
    except Exception as e:
        # A check tripped over something unexpected in the learner's program.
        return f"Not quite yet. Something isn't the kind of value I expected. ({e})"
    return None


def kit_run(job_json):
    job = json.loads(job_json)
    src, world = job["code"], job.get("world")
    r = execute(src, Run(job.get("inputs", []), world, live=True, seed=job.get("seed")))
    res = dict(waiting=r.waiting, error=r.error, events=r.events, world=bool(r.world or world), out=r.out)
    if not r.waiting and not r.error and job.get("check"):
        res["checked"] = True
        res["fail"] = check_step(src, r, job["check"], world)
    try:
        return json.dumps(res)
    except (TypeError, ValueError):  # something undrawable, like t.pensize(print)
        res.update(events=[], checked=False, error=dict(line=None, raw="", help="One of the drawing commands was given something that can't be drawn."))
        return json.dumps(res)
