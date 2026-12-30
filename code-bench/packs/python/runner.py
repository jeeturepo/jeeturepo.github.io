# Runs a learner's program inside Pyodide and checks it. Talks to the page through
# two functions the worker provides: kit_emit(text) and kit_need(prompt).
import ast, builtins, copy, gc, io, json, math, os, random, re, shutil, sys, tempfile, time, traceback, types

import js

FILE = "your code"
MAX_OUT = 30000
MAX_EVENTS = 12000
MAX_SECONDS = 10  # of work, not counting sleep
sys.setrecursionlimit(320)
os.makedirs("/kit", exist_ok=True)
sys.path.append("/kit")  # torch.py goes here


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
        self.chart, self.charts = None, []
        self.rngs = 0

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


# ---------------------------------------------------------------- charts and data

INKS = ["#2f6bff", "#f0503c", "#1c9a5b", "#c98a00", "#8a4fd0", "#13235a"]
LETTERS = dict(r="#f0503c", b="#2f6bff", g="#1c9a5b", k="black", y="#c98a00", m="#8a4fd0", c="#0aa5b5", w="white")


def nice(low, high, most=6):
    """Round numbers for an axis."""
    raw = (high - low) / most or 1
    size = 10 ** math.floor(math.log10(raw))
    step = next(k * size for k in (1, 2, 2.5, 5, 10) if k * size >= raw * 0.999)
    first = math.ceil(low / step - 1e-9)
    return [i * step for i in range(first, int(high / step + 1e-9) + 1)] or [low]


class Chart:
    """One picture. The parts are kept, so that a check can look at them, and drawn by show()."""
    def __init__(self):
        self.parts, self.title, self.xlabel, self.ylabel = [], "", "", ""
        self.legend, self.xlim, self.ylim, self.grid = False, None, None, False
        self.names, self.ticks = [], None  # words along the bottom: from the data, or from xticks

    def places(self, x):
        """Words along the bottom get the places 0, 1, 2... The same word is always at the same place."""
        words = [str(v) for v in x]
        self.names += [w for w in dict.fromkeys(words) if w not in self.names]
        return words, [float(self.names.index(w)) for w in words]

    def ink(self, colour):
        if colour is None:
            return INKS[sum(p["kind"] != "text" for p in self.parts) % len(INKS)]
        if isinstance(colour, str):
            if re.fullmatch(r"C\d", colour):
                return INKS[int(colour[1]) % len(INKS)]
            return LETTERS.get(colour, colour.replace("tab:", ""))
        return css(*colour)

    def inks(self, colour, n, values=False):
        """One colour for each of n things. values: a list of numbers means groups, not red, green and blue."""
        if colour is None or isinstance(colour, str):
            return [self.ink(colour)] * max(1, n)
        many = list(colour.numpy() if hasattr(colour, "detach") else colour)
        if any(hasattr(v, "__iter__") for v in many):  # names, or (r, g, b)s
            many = [self.ink(v) for v in many]
            return [many[i % len(many)] for i in range(max(1, n))]
        if values and len(many) == n:
            return [INKS[int(v) % len(INKS)] if math.isfinite(v) else INKS[0] for v in many]
        if len(many) in (3, 4):
            return [css(*many[:3])] * max(1, n)
        raise ValueError(f"there should be one colour for each, so {n}, not {len(many)}")

    def draw(self):
        if len(NOW.events) + sum(len(p["x"]) for p in self.parts) > MAX_EVENTS - 300:
            raise StopRun("That's too many points to draw here. Try fewer than 10,000 in all.")
        L, R, B, T = -138, 148, -118, 122  # the frame, on the drawing sheet
        e = NOW.event
        e("bg", "#fff")
        e("clear")
        text = lambda x, y, s, align="center", size=11, colour="#13235a": e("text", x, y, str(s)[:60], colour, align, size)
        pictures = [p for p in self.parts if p["kind"] == "image"]
        if pictures:
            self.picture(pictures[-1], L, R, B, T)
            text(5, 132, self.title, size=14)
            return
        ticks = self.ticks or list(enumerate(self.names))
        bars = [p for p in self.parts if p["kind"] == "bar"]
        xs = [x for p in self.parts for x in p["x"]]
        ys = [y for p in self.parts if p["kind"] != "bar" for y in p["y"]] + [v for p in bars for y, b in zip(p["y"], p["base"]) for v in (b, b + y)]
        def span(values, limit, pad):
            values = [v for v in values if math.isfinite(v)]
            a, b = (min(values), max(values)) if values else (0, 1)
            if a == b:
                a, b = a - 1, b + 1
            a, b = a - (b - a) * pad, b + (b - a) * pad
            low, high = limit or (None, None)
            if low is not None:
                a, b = low, b if b > low else low + 1
            if high is not None:
                a, b = a if a < high or low is not None else high - 1, high
            return a, b
        x0, x1 = span(xs + [x + s * p["width"] / 2 for p in bars for x in p["x"] for s in (-1, 1)], self.xlim, 0.05)
        y0, y1 = span(ys, self.ylim, 0.06)
        if not self.ylim and bars and min([v for v in ys if math.isfinite(v)] or [0]) == 0:
            y0 = 0
        X = lambda x: L + (x - x0) / (x1 - x0) * (R - L)
        Y = lambda y: B + (y - y0) / (y1 - y0) * (T - B)
        inside = lambda x, y: math.isfinite(x + y) and L - 0.5 <= x <= R + 0.5 and B - 0.5 <= y <= T + 0.5
        line = lambda a, b, c, d, colour, size: e("line", a, b, c, d, colour, size, 0, 0)
        for y in nice(y0, y1):
            line(L, Y(y), R, Y(y), "#e3e8f5", 1)
            text(L - 6, Y(y) - 4, f"{y:g}", "right")
        if ticks:
            gap = min([abs(X(b[0]) - X(a[0])) for a, b in zip(ticks, ticks[1:])] or [R - L]) or 1
            longest = max(1, max(len(str(n)) for _, n in ticks))
            size = max(7.5, min(11, gap / (0.58 * longest)))
            letter = 0.58 * size
            every = 1 if gap / letter >= min(4, longest) else math.ceil(min(longest, 8) * letter / gap)  # too tight: leave some out
            def short(n):
                room = int(gap * every / letter)
                return n if len(n) <= room else n[:max(1, room - 1)] + "."
            while every < len(ticks) and len({short(str(n)) for _, n in ticks[::every]}) < len({str(n) for _, n in ticks[::every]}):
                every += 1  # two different names would look the same, so leave out more of them
            for x, n in ticks[::every]:
                if L - 1 <= X(x) <= R + 1:
                    text(X(x), B - 15, short(str(n)), size=size)
        else:
            for x in nice(x0, x1):
                if self.grid:
                    line(X(x), B, X(x), T, "#e3e8f5", 1)
                text(X(x), B - 15, f"{x:g}")
        for p in self.parts:
            pts = [(X(x), Y(y)) for x, y in zip(p["x"], p["y"])]
            if p["kind"] == "bar":
                half = p["width"] / 2 * (R - L) / (x1 - x0)
                for (x, _), y, base, c in zip(pts, p["y"], p["base"], p["colours"]):
                    if math.isfinite(x + y + base):
                        a, b = (Y(min(y1, max(y0, v))) for v in (base, base + y))
                        l, r = (min(R, max(L, v)) for v in (x - half, x + half))
                        if r > l:
                            e("fill", [[l, a], [l, b], [r, b], [r, a]], c)
            elif p["kind"] == "text":
                text(*pts[0], p["text"], "left", 11, p["colours"][0])
            else:
                if p["line"]:
                    for a, b in zip(pts, pts[1:]):
                        cut = math.isfinite(sum(a + b)) and clip(a, b, L, R, B, T)
                        if cut:
                            line(*cut, p["colours"][0], p["size"])
                if p["dots"]:
                    for (x, y), c in zip(pts, p["colours"]):
                        if inside(x, y):
                            e("dot", x, y, p["dot"], c)
        line(L, B, R, B, "#13235a", 1.5)
        line(L, B, L, T, "#13235a", 1.5)
        text(5, 132, self.title, size=14)
        text(5, B - 31, self.xlabel)
        text(L, T + 6, self.ylabel, "left")
        if self.legend:
            for i, p in enumerate(q for q in self.parts if q["label"]):
                e("dot", R + 8, T - 8 - i * 16, 8, p["colours"][0] if p["colours"] else "black")
                text(R + 15, T - 12 - i * 16, p["label"], "left")

    def picture(self, p, L, R, B, T):
        rows = p["rows"]
        h, w = len(rows), len(rows[0])
        s = min((R - L) / w, (T - B) / h)
        left, top = 5 - s * w / 2, (T + B) / 2 + s * h / 2
        flat = [v for r in rows for v in r if math.isfinite(v)] or [0]
        low, high = min(flat) if p["low"] is None else p["low"], max(flat) if p["high"] is None else p["high"]
        for y, row in enumerate(rows):
            for x, v in enumerate(row):
                k = min(1, max(0, (v - low) / (high - low))) if high > low and v == v else 0
                a, b = left + x * s, top - y * s
                e = p["paint"](k)
                NOW.event("fill", [[a, b], [a + s, b], [a + s, b - s], [a, b - s]], "rgb(%d,%d,%d)" % e)
        for a, b, c, d in ((left, top, left + w * s, top), (left, top - h * s, left + w * s, top - h * s), (left, top, left, top - h * s), (left + w * s, top, left + w * s, top - h * s)):
            NOW.event("line", a, b, c, d, "#13235a", 1.5, 0, 0)


def clip(a, b, L, R, B, T):
    """The part of a line that's inside the frame."""
    t0, t1, dx, dy = 0, 1, b[0] - a[0], b[1] - a[1]
    for p, q in ((-dx, a[0] - L), (dx, R - a[0]), (-dy, a[1] - B), (dy, T - a[1])):
        if p == 0:
            if q < 0:
                return None
        elif p < 0:
            t0 = max(t0, q / p)
        else:
            t1 = min(t1, q / p)
    return None if t0 > t1 else (a[0] + t0 * dx, a[1] + t0 * dy, a[0] + t1 * dx, a[1] + t1 * dy)


def mix(a, b, k):
    return tuple(round(x + (y - x) * k) for x, y in zip(a, b))


PAINTS = {
    "gray": lambda k: mix((0, 0, 0), (255, 255, 255), k), "gray_r": lambda k: mix((255, 255, 255), (0, 0, 0), k),
    "Blues": lambda k: mix((240, 245, 255), (20, 50, 140), k),
    "bwr": lambda k: mix((47, 107, 255), (255, 255, 255), k * 2) if k < 0.5 else mix((255, 255, 255), (240, 80, 60), k * 2 - 1),
}


def make_pyplot():
    """A small matplotlib.pyplot with the usual commands. The same programs work with the real one."""
    m = types.ModuleType("matplotlib.pyplot")

    def chart():
        NOW.chart = NOW.chart or Chart()
        return NOW.chart

    # options that only change small details, so leaving them out does no harm
    quiet = set("alpha edgecolor edgecolors ec linewidths markersize ms markeredgecolor zorder align fontsize size weight fontweight family "
                "fontfamily style ha va loc rotation figsize dpi aspect interpolation capsize pad labelpad frameon title block axis which bbox ncol".split())

    def known(name, options):
        for k in options:
            if k not in quiet:
                raise TypeError(f"plt.{name} in this kit doesn't know {k}")

    def floats(values, what):
        if hasattr(values, "detach"):
            values = values.numpy()  # a tensor. Like the real one, it refuses one that is still learning
        if isinstance(values, str):
            raise TypeError(f"{what} should be a list of numbers, not {values!r}")
        try:
            values = list(values)
        except TypeError:
            values = [values]
        try:
            return [float(v) for v in values]
        except (TypeError, ValueError):
            raise TypeError(f"{what} should be a list of numbers, not {values!r}"[:200]) from None

    def pair(x, y):
        """Returns the names (or None), and both as numbers."""
        x = x.numpy() if hasattr(x, "detach") else x
        x = [x] if isinstance(x, str) or not hasattr(x, "__iter__") else [str(v) if isinstance(v, str) else v for v in x]
        names, y = None, floats(y, "y")
        if any(isinstance(v, str) for v in x):
            names, x = chart().places(x)
        else:
            x = floats(x, "x")
        if len(x) != len(y):
            raise ValueError(f"x and y must have the same length, but x has {len(x)} and y has {len(y)}")
        return names, x, y

    def add(kind, x, y, colours, label="", **more):
        chart().parts.append(dict(kind=kind, x=x, y=y, colours=colours, label=label or "", **more))

    def plot(*data, color=None, label="", linewidth=2.5, marker="", linestyle="-", c=None, lw=None, ls=None, **options):
        known("plot", options)
        data = list(data)
        if not data:
            raise TypeError("plt.plot needs some numbers to draw")
        while data:  # plot(x, y) or plot(y), each with a style like "o" after it, and more of them if you like
            x, y, fmt = data.pop(0), None, ""
            if data and not isinstance(data[0], str):
                y = data.pop(0)
            if data and isinstance(data[0], str):
                fmt = data.pop(0)
            if y is None:
                y = floats(x, "y")
                x = range(len(y))
            names, x, y = pair(x, y)
            word = fmt if len(fmt) > 2 and fmt.isalpha() else None  # a whole colour name, like "orange"
            letter = word or next((ch for ch in fmt if ch in LETTERS), None)
            fmt = "" if word else fmt
            mark = marker or any(ch in "o.x+s^*" for ch in fmt)
            joined = "-" in fmt or not fmt or not mark
            add("line", x, y, [chart().ink(color or c or letter)] * max(1, len(x)), label, names=names, line=joined and (ls or linestyle) not in ("", " ", "None", "none"), dots=bool(mark), size=lw or linewidth, dot=7)

    def scatter(x, y, s=36, c=None, color=None, label="", marker="o", cmap=None, **options):
        known("scatter", options)
        names, x, y = pair(x, y)
        s = s if isinstance(s, (int, float)) else (floats(s, "s") or [36])[0]
        add("scatter", x, y, chart().inks(c if c is not None else color, len(x), values=True), label, names=names, line=False, dots=True, size=0, dot=max(2, float(s) ** 0.5 * 1.3))

    def bar(x, height, width=0.8, bottom=0, color=None, label="", tick_label=None, **options):
        known("bar", options)
        names, xs, ys = pair(x, height)
        base = floats(bottom, "bottom")
        base = base * len(xs) if len(base) == 1 else base
        if len(base) != len(xs):
            raise ValueError(f"bottom needs one number for each bar, so {len(xs)}, not {len(base)}")
        if tick_label is not None:
            chart().ticks = list(zip(xs, tick_label))
        add("bar", xs, ys, chart().inks(color, len(xs)), label, names=names, width=width, base=base)

    def hist(x, bins=10, color=None, label="", **options):
        known("hist", options)
        x = [v for v in floats(x, "hist's data") if math.isfinite(v)]
        if isinstance(bins, int):
            if bins < 1:
                raise ValueError("bins should be 1 or more")
            a, b = (min(x), max(x)) if x else (0, 1)
            if a == b:
                a, b = a - 0.5, b + 0.5
            edges = [a + (b - a) * i / bins for i in range(bins + 1)]
        else:
            edges = floats(bins, "bins")
            if len(edges) < 2:
                raise ValueError("a list of bins needs at least two edges")
        counts = [0] * (len(edges) - 1)
        for v in x:
            for i in range(len(counts)):
                if edges[i] <= v < edges[i + 1] or i == len(counts) - 1 and v == edges[-1]:
                    counts[i] += 1
                    break
        gap = edges[1] - edges[0]
        add("bar", [(p + q) / 2 for p, q in zip(edges, edges[1:])], [float(n) for n in counts], [chart().ink(color)] * len(counts), label, names=None, width=gap * 0.94, base=[0.0] * len(counts))

    def imshow(grid, cmap="Blues", vmin=None, vmax=None, **options):
        known("imshow", options)
        rows = [floats(r, "each row") for r in (grid.numpy() if hasattr(grid, "detach") else grid)]
        if not rows or not rows[0] or any(len(r) != len(rows[0]) for r in rows):
            raise ValueError("imshow needs a grid: a list of rows that are all equally long")
        if len(rows) * len(rows[0]) > 5000:
            raise ValueError("that picture is too big to draw here. Keep it under 5000 squares")
        add("image", [], [], [], rows=rows, paint=PAINTS.get(cmap, PAINTS["Blues"]), low=vmin, high=vmax)

    def axhline(y=0, color="gray", linewidth=1.5, **_):
        c = chart()
        xs = [v for p in c.parts for v in p["x"]] or [0, 1]
        add("line", [min(xs), max(xs)], [float(y)] * 2, [c.ink(color)] * 2, line=True, dots=False, size=linewidth, dot=0)

    def axvline(x=0, color="gray", linewidth=1.5, **_):
        c = chart()
        ys = [v for p in c.parts for v in p["y"]] or [0, 1]
        add("line", [float(x)] * 2, [min(ys), max(ys)], [c.ink(color)] * 2, line=True, dots=False, size=linewidth, dot=0)

    def text(x, y, s, color="black", **_):
        add("text", [float(x)], [float(y)], [chart().ink(color)], text=str(s))

    def title(s, **_): chart().title = str(s)
    def xlabel(s, **_): chart().xlabel = str(s)
    def ylabel(s, **_): chart().ylabel = str(s)
    def legend(labels=None, *_, **__):
        c = chart()
        c.legend = True
        if labels is not None and all(isinstance(v, str) for v in labels):
            for p, name in zip([p for p in c.parts if p["kind"] in ("line", "scatter", "bar")], labels):
                p["label"] = name

    def grid(on=True, **_): chart().grid = bool(on)

    def xticks(ticks=None, labels=None, **_):
        if ticks is not None:
            ticks = floats(ticks, "ticks")
            chart().ticks = list(zip(ticks, labels if labels is not None else [f"{t:g}" for t in ticks])) or None

    def limits(name):
        def f(low=None, high=None, left=None, right=None, bottom=None, top=None):
            low = next((v for v in (low, left, bottom) if v is not None), None)
            high = next((v for v in (high, right, top) if v is not None), None)
            if hasattr(low, "__iter__"):
                low, high = low
            low, high = (None if v is None else float(v) for v in (low, high))
            if low is not None and high is not None and low >= high:
                raise ValueError(f"{name} needs a small number first and then a bigger one")
            setattr(chart(), name, (low, high))
        f.__name__ = name
        return f

    def show(*_, **__):
        c, NOW.chart = NOW.chart, None
        if c and (c.parts or c.title):
            NOW.charts.append(c)
            c.draw()

    for f in (plot, scatter, bar, hist, imshow, axhline, axvline, text, title, xlabel, ylabel, legend, grid, xticks, limits("xlim"), limits("ylim"), show):
        f.__qualname__ = "plt." + f.__name__  # for Python's own error messages
        setattr(m, f.__name__, f)
    m.figure = m.tight_layout = m.colorbar = m.pause = lambda *a, **k: None

    def missing(name):
        if name.startswith("__"):
            raise AttributeError(name)
        raise AttributeError(f"plt.{name} isn't in this kit's small matplotlib. plot, scatter, bar, hist and imshow are.")
    m.__getattr__ = missing
    return m


def make_digits():
    """1,797 pictures of handwritten digits, 8 by 8, by 13 people."""
    m = types.ModuleType("digits")

    def load():
        """Returns the pictures and their labels."""
        import numpy as np
        raw = np.fromfile("/digits.bin", dtype=np.uint8).reshape(-1, 65)
        return raw[:, :64].reshape(-1, 8, 8).astype(float), raw[:, 64].astype("int64")

    m.load = load
    return m


def kit_numpy():
    """Called once, when numpy is loaded for the first time."""
    import numpy as np
    np.set_printoptions(legacy="1.25", suppress=True)  # a number from an array prints as 3.5, not np.float64(3.5)
    fresh = np.random.default_rng

    def default_rng(seed=None):
        """A program that asks for input is run again from the top, so its luck must be the same."""
        if seed is None and NOW and NOW.seed is not None:
            NOW.rngs += 1
            seed = NOW.seed % 2 ** 32 + NOW.rngs
        return fresh(seed)
    np.random.default_rng = default_rng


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
    sys.modules["robot"], sys.modules["turtle"], sys.modules["digits"] = make_robot(), make_turtle(), make_digits()
    pyplot, matplotlib = make_pyplot(), types.ModuleType("matplotlib")
    matplotlib.pyplot, matplotlib.__path__ = pyplot, []
    sys.modules["matplotlib"], sys.modules["matplotlib.pyplot"] = matplotlib, pyplot
    if "torch" not in sys.modules and re.search(r"^[ \t]*(import|from)\s.*\btorch\b", src, re.M):
        try:
            import torch
        except ImportError:
            pass  # the program's own import then explains it
    if "torch" in sys.modules:
        sys.modules["torch"]._fresh(r.seed)
    if r.seed is not None:
        random.seed(r.seed)
        if "numpy" in sys.modules:
            sys.modules["numpy"].random.seed(r.seed % 2 ** 32)
    keep = {k: getattr(random, k) for k in ("randint", "choice", "shuffle", "random")}
    r.ns = {"__name__": "__main__", "__builtins__": builtins}
    try:
        code = compile(stoppable(src + ("\n" + r.tail if r.tail else "")), FILE, "exec")
        js.kit_limit(MAX_SECONDS)
        exec(code, r.ns)
        pyplot.show()  # in case the program forgot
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


TORCH_HELP = [  # part of PyTorch's message -> what to do about it
    ("shapes cannot be multiplied", "The two shapes don't fit together: the numbers in the middle must be the same. Print .shape of each one."),
    ("size mismatch, got input", "The two shapes don't fit together. Print .shape of each one."),
    ("must match the size of tensor b", "These two tensors have different shapes. Print .shape of each one."),
    ("Expected input batch_size", "There must be one label for each row of scores. Print .shape of both."),
    ("Target size (", "The guesses and the truth have different shapes. y.reshape(-1, 1) makes a column of y."),
    ("must have the same dtype", "One of them isn't float32, which is what a model works with. Put .float() after it."),
    ("to have the same dtype", "One of them isn't float32, which is what a model works with. Put .float() after it."),
    ("vectors to have same dtype", "They hold different kinds of numbers. Put .float() after the one with whole numbers."),
    ("bias type (", "The input isn't float32, which is what a model works with. Put .float() after it."),
    ("can't be cast to the desired", "This tensor holds whole numbers, and decimals are needed here. Put .float() after it."),
    ("but expected Float", "The truth has whole numbers here, and this needs decimals. Put .float() after it."),
    ("must be Tensor, not", ""),  # see tensor_help
    ("target dtype to be Long", "The labels must be whole numbers here. Put .long() after them."),
    ("is out of bounds.", "There's a label that's bigger than the number of scores in a row. The last layer needs one output for each kind of answer."),
    ("could not infer output dtype", "You can't take the mean of whole numbers here. Put .float() before it."),
    ("a second time", "backward() works once for each calculation. Work out the guess and the loss again in every step, inside the loop."),
    ("does not require grad", "Nothing in this calculation is marked for learning. Did you forget requires_grad=True, or is it inside torch.no_grad()? Or did you write w = w - ...? That makes a new tensor. Use w -= ... instead."),
    ("modified by an inplace operation", "A tensor that backward() still needs was changed. Make a new one, like y = y * 2, and not y *= 2."),
    ("in-place operation", "Change a tensor that's learning inside `with torch.no_grad():`, so that PyTorch doesn't try to follow the change."),
    ("only for scalar outputs", "backward() starts from one single number. Use .mean() or .sum() to make one."),
    ("Can't call numpy()", "This tensor still remembers how it was made. Put .detach() in front: t.detach().numpy()."),
    ("floating point and complex dtype can require", "Only decimal numbers can learn. Write 3.0 in place of 3."),
    ("more than one value is ambiguous", "This compares every number in a tensor, so there are many answers. Use .all() or .any() to make it one."),
    ("cannot be converted to Scalar", "item() is for a tensor with a single number. Use tolist() for more."),
    ("Module.__init__() call", "The first line in __init__ must be super().__init__()."),
    ("super().__init__()", "The first line in __init__ must be super().__init__()."),
    ('missing the required "forward"', "Your model needs a function called forward(self, x). Check the spelling, and that it's inside the class."),
    ("channels, but got", "The first number of nn.Conv2d must be the number of channels that come in. For the first one that's 1, and X needs the shape (pictures, 1, 8, 8). For the next one it's what the Conv2d before gives out."),
    ("loading state_dict", "The saved weights are from a model with other layers. Build the same model first."),
    ("list is not a Module subclass", "nn.Sequential wants the parts one by one, not in a list. Put a * in front of the list: nn.Sequential(*parts)."),
    ("optimizer can only optimize", "The optimizer needs the weights, not the model: write model.parameters()."),
    ("Size mismatch between tensors", "TensorDataset needs as many labels as examples. Print .shape of both."),
    ("dropout probability", "Dropout takes a part from 0 to 1. For half, write nn.Dropout(0.5)."),
    ("between 0 and 1", "BCELoss wants chances from 0 to 1. Put nn.Sigmoid() at the end of the model, or use nn.BCEWithLogitsLoss()."),
    ("Dimension out of range", "This tensor doesn't have that many dimensions. Print its .shape. The first one is dim=0."),
    ("with a bool tensor", "This tensor holds True and False. Put .float() or .long() after it before you calculate with it."),
    ("with two bool", "These tensors hold True and False. Put .float() or .long() after them before you calculate."),
    ("view size is not compatible", "Use .reshape() in place of .view() here."),
    ("size of the tensor doesn't match", "The value has another shape than the place you put it in. Print .shape of both."),
    ("kit's small PyTorch", "The real PyTorch may have it. This small copy only has what the lessons need."),
]


def suggest(name, options):
    import difflib
    m = difflib.get_close_matches(name, [o for o in options if not o.startswith("_")], 1, 0.7)
    return m[0] if m else None


def tensor_help(e, msg):
    """What to do about an error that came from inside torch."""
    if isinstance(e, ImportError) and "from 'torch" in msg and "partially" not in msg:
        return "The real PyTorch may have it. This small copy only has what the lessons need. Check the spelling first."
    where = e.__traceback__
    while where and where.tb_next:
        where = where.tb_next
    if not where or os.path.basename(where.tb_frame.f_code.co_filename) != "torch.py":
        return ""
    if "kit's small PyTorch" in msg and isinstance(e, AttributeError) and getattr(e, "obj", None) is not None:
        near = suggest(e.name, dir(e.obj)) or next((n for n in dir(e.obj) if n.lower() == e.name.lower()), None)
        if near:
            return f"There's no {e.name} here. Did you mean {near}?"
    m = re.search(r"must be Tensor, not (\w+)", msg)
    if m:
        what = m[1]
        return ("Your model gives back two things. Take both, like a, b = model(X)." if what == "tuple" else
                "This is None. Often that means a function forgot to return something. Does forward end with return?" if what == "NoneType" else
                f"This is a normal {'list' if what == 'list' else 'number'}, and a tensor is needed here. Use torch.tensor( )." if what in ("list", "int", "float") else
                "This is a numpy array, and a tensor is needed here. Use torch.from_numpy( )." if what == "ndarray" else
                f"nn.{what}( ) only makes the part. Make it first, like part = nn.{what}(), and then use it: part(x). For ReLU, torch.relu(x) does both at once." if what in ("ReLU", "Sigmoid", "Tanh") else
                "This isn't a tensor, and a tensor is needed here.")
    return next((text for part, text in TORCH_HELP if part in msg), "")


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
        if js.kit_why() == "memory":
            return dict(line=line, raw="", help="The program filled up the memory, so I stopped it. Is there a list that keeps growing, or something very big?")
        if "torch" in sys.modules and ".backward(" in src:
            return dict(line=line, raw="", help=f"This took longer than {MAX_SECONDS} seconds, so I stopped it. For training, take fewer steps or a smaller network. Or is there a loop that never ends?")
        return dict(line=line, raw="", help="This went on and on, so I stopped it. Is there a loop that never ends, or a function that calls itself far too often?")
    if isinstance(e, StopRun):
        return dict(line=None, raw="", help=msg)
    if isinstance(e, RobotCrash):
        return dict(line=line, raw="", help=msg)
    if isinstance(e, MemoryError):
        return dict(line=line, raw=raw, help="The program filled up all the memory. Is there a list that never stops growing?")
    low = msg.lower()
    h = tensor_help(e, msg)
    if h:
        pass
    elif isinstance(e, TabError) or "unindent" in low:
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
        h = (f"{e.name} didn't load. Connect to the internet, then close the app and open it again." if e.name in ("numpy", "torch") else
             "That module isn't in this kit. Python's own modules work, and so do numpy, torch, matplotlib.pyplot, robot, turtle and digits.")
    elif isinstance(e, OverflowError):
        h = "A number got far too big for Python to work with."
    elif isinstance(e, TypeError):
        if "in this kit doesn't know" in low:
            h = "The real matplotlib has that option, but this small one doesn't. Leave it out."
        elif "unsupported operand" in low and "nonetype" in low:
            h = ("A .grad is None until backward() has filled it in. And only the tensor you marked with requires_grad gets one, not a new tensor made from it."
                 if line and ".grad" in src.split("\n")[line - 1] else
                 "One of these is None. Often that means a function forgot to return something.")
        elif "concatenate" in low or "unsupported operand" in low:
            h = "You're mixing types that don't go together, like text and a number. Use int() or str(), or an f-string."
        elif "positional argument" in low:
            h = "The number of inputs in the brackets doesn't match what the function asks for."
        elif "not callable" in low:
            h = "You put ( ) after something that isn't a function. Did you use a function's name for a variable?"
        elif "nonetype" in low:
            h = "One of these is None. Often that means a function forgot to return something."
        else:
            h = "Something here is the wrong type for the job."
    elif isinstance(e, ValueError) and ("broadcast" in low or "matmul" in low or "not aligned" in low):
        h = "The shapes of these two arrays don't fit together. Print .shape of each one to see why."
    elif isinstance(e, ValueError) and "truth value of an array" in low:
        h = "This compares every number in an array, so there are many answers. Use .all() or .any() to make it one."
    elif isinstance(e, ValueError) and "inhomogeneous" in low:
        h = "To make an array, all the rows must have the same length."
    elif isinstance(e, ValueError):
        h = ("That text can't be turned into a number." if "invalid literal" in low or "could not convert" in low
             else "The type is right, but the value doesn't work here.")
    elif isinstance(e, AttributeError):
        s = getattr(e, "name", None)
        obj = getattr(e, "obj", None)
        near = suggest(s, dir(obj)) if s and obj is not None else None
        h = "This is None. Often that means a function forgot to return something." if msg.startswith("'NoneType'") else f"There's no {s} on this. Did you mean {near}?" if near else "This kind of thing doesn't have that ability. Check the name after the dot."
    elif isinstance(e, RecursionError):
        h = "A function kept calling itself and never stopped. It needs an if that ends it."
    elif isinstance(e, AssertionError):
        h = "This assert is not true yet. That's a test telling you what to fix."
    return dict(line=line, raw=raw, help=h)


# ---------------------------------------------------------------- checking

def brief(v):
    """A value for a message. Functions and models go by their name."""
    return v.__name__ if callable(v) and hasattr(v, "__name__") else "model" if type(v).__module__ != "builtins" and hasattr(v, "state_dict") else repr(v)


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
            raise CheckFail(f"{getattr(f, '__name__', 'It')}({', '.join(map(brief, a))}) never finished. Is there a loop that never ends?")
        except Exception as e:
            x = explain(e, src)
            name = getattr(f, "__name__", "It")
            raise CheckFail(f"{name}({', '.join(map(brief, a))}) crashed. {x['raw'] or x['help']}")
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

    def loops_in(name):
        """Is there a loop in this function?"""
        return any(isinstance(n, (ast.For, ast.While, ast.ListComp, ast.GeneratorExp, ast.SetComp, ast.DictComp))
                   for d in ast.walk(tree) if isinstance(d, ast.FunctionDef) and d.name == name for n in ast.walk(d))

    env = dict(
        loops_in=loops_in,
        need=need, re=re, fast=fast, parts=parts, take=take, run=run, run_src=run_src, run_world=run_world, fn=fn, def_src=def_src,
        call=lambda f, *a: guarded(f, a)[0], shown=lambda f, *a: guarded(f, a)[1],
        has=lambda *k: any(type(n).__name__ in k for n in ast.walk(tree)),
        calls=lambda *k: any(isinstance(n, ast.Call) and (getattr(n.func, "id", None) in k or getattr(n.func, "attr", None) in k)
                             for n in ast.walk(tree)),
        code=code, numbers=numbers, with_values=with_values, out=r.out, charts=r.charts, lines=r.lines, ns=r.ns, src=src, world=r.world, segments=r.segs, closed=r.closed, headings=r.starts,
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
    """Runs the learner's program, then the step's check."""
    if hasattr(sys.modules.get("torch"), "_gone"):  # the kit's own one: a program may have broken it, like torch.tensor = 5
        for name in [n for n in sys.modules if n.split(".")[0] == "torch"]:
            del sys.modules[name]
    gc.collect()  # Python's memory never shrinks here, so use what the last program left
    job = json.loads(job_json)
    src, world = job["code"], job.get("world")
    r = execute(src, Run(job.get("inputs", []), world, live=not job.get("quiet"), seed=job.get("seed")))
    res = dict(waiting=r.waiting, error=r.error, events=r.events, world=bool(r.world or world), out=r.out)
    if not r.waiting and not r.error and job.get("check"):
        res["checked"] = True
        res["fail"] = check_step(src, r, job["check"], world)
    try:
        return json.dumps(res)
    except (TypeError, ValueError):  # something undrawable, like t.pensize(print)
        res.update(events=[], checked=False, error=dict(line=None, raw="", help="One of the drawing commands was given something that can't be drawn."))
        return json.dumps(res)
