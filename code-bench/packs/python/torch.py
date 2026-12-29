"""A small stand-in for PyTorch, built on numpy, for the lessons of this kit.

The commands it has work like the real ones and give the same answers (test/torch-same.py compares them).
Random numbers differ, and it only knows what the lessons need. It is not made by the PyTorch project."""
import builtins, math, pickle, sys, types
from collections import OrderedDict, namedtuple
import numpy as np

__version__ = "2.0-kit"
__path__ = []  # lets "import torch.nn" work
_py = {k: getattr(builtins, k) for k in ("sum", "max", "min", "abs", "all", "any", "round", "float", "int", "bool")}


# ---------------------------------------------------------------- types and shapes

class dtype:
    def __init__(self, name, np_type, word):
        self.name, self.np, self.word = name, np.dtype(np_type), word

    def __repr__(self):
        return "torch." + self.name


float32, float64 = dtype("float32", "float32", "float"), dtype("float64", "float64", "double")
int64, int32, uint8 = dtype("int64", "int64", "long int"), dtype("int32", "int32", "int"), dtype("uint8", "uint8", "unsigned char")
bool = dtype("bool", "bool", "bool")
float, double, long, int = float32, float64, int64, int32
_TYPES = {t.np: t for t in (float32, float64, int64, int32, uint8, bool)}


class Size(tuple):
    def __repr__(self):
        return f"torch.Size({list(self)})"

    def numel(self):
        return math.prod(self)


class device:
    def __init__(self, name="cpu"):
        self.type = str(name).split(":")[0]
        if self.type != "cpu":
            raise RuntimeError(f"There's no {self.type} here. This kit only has the cpu.")

    def __repr__(self):
        return f"device(type='{self.type}')"

    def __str__(self):
        return self.type

    def __eq__(self, other):
        return str(self) == str(other)

    def __hash__(self):
        return hash(self.type)


# ---------------------------------------------------------------- printing, by PyTorch's own rules

def _number_format(values):
    """Returns a function that prints one number, and the width that fits them all."""
    if values.dtype.kind != "f":
        words = [str(v) for v in values.tolist()]
        return str, _py["max"]([len(w) for w in words] or [0])
    ok = values[np.isfinite(values) & (values != 0)].astype("float64")
    if not len(ok):
        show = lambda v: f"{v:.0f}." if math.isfinite(v) else str(v)
    else:
        a = np.abs(ok)
        big, small = a.max(), a.min()
        if np.all(ok == np.ceil(ok)):
            if big / small > 1000 or big > 1e8:
                show = lambda v: f"{v:.4e}"
            else:
                show = lambda v: f"{v:.0f}." if math.isfinite(v) else str(v)
        elif big / small > 1000 or big > 1e8 or small < 1e-4:
            show = lambda v: f"{v:.4e}"
        else:
            show = lambda v: f"{v:.4f}"
    return show, _py["max"]([len(show(v)) for v in ok.tolist()] or [0])


def _lines(a, indent, show, width, cut):
    if a.ndim == 0:
        return show(a.item())
    if a.ndim == 1:
        per = _py["max"](1, (80 - indent) // (width + 2))
        values = [show(v).rjust(width) for v in a.tolist()] if not cut or len(a) <= 6 else [show(v).rjust(width) for v in a[:3].tolist()] + [" ..."] + [show(v).rjust(width) for v in a[-3:].tolist()]
        rows = [", ".join(values[i:i + per]) for i in range(0, len(values), per)]
        return "[" + (",\n" + " " * (indent + 1)).join(rows) + "]"
    parts = list(a) if not cut or len(a) <= 6 else list(a[:3]) + [None] + list(a[-3:])
    parts = ["..." if p is None else _lines(p, indent + 1, show, width, cut) for p in parts]
    return "[" + ("," + "\n" * (a.ndim - 1) + " " * (indent + 1)).join(parts) + "]"


def _corners(a):
    for d in range(a.ndim):
        if a.shape[d] > 6:
            a = np.concatenate([a.take(range(3), d), a.take(range(-3, 0), d)], d)
    return a


def _text(t, name="tensor"):
    a, more = t._a, []
    cut = a.size > 1000
    show, width = _number_format((_corners(a) if cut else a).ravel())
    if a.ndim == 0:
        width = 0
    if a.size == 0:
        inner = "[]"
        if a.ndim != 1:
            more.append(f"size={tuple(a.shape)}")
    else:
        inner = _lines(a, len(name) + 1, show, width, cut)
    if t.dtype not in (float32, int64, bool) or a.size == 0 and t.dtype is not float32:
        more.append(f"dtype={t.dtype}")
    if t._back is not None:
        more.append(f"grad_fn=<{t._op}>")
    elif t.requires_grad:
        more.append("requires_grad=True")
    text = f"{name}({inner}"
    room = len(text) - text.rfind("\n") + 1  # counted as PyTorch counts it
    for m in more:
        if room + len(m) + 2 > 80:
            text, room = text + ",\n" + " " * (len(name) + 1) + m, len(name) + 1 + len(m)
        else:
            text, room = text + ", " + m, room + len(m) + 2
    return text + ")"


# ---------------------------------------------------------------- slopes on or off

_on = [True]


class _Switch:
    def __init__(self, to):
        self.to = to

    def __enter__(self):
        self.was, _on[0] = _on[0], self.to

    def __exit__(self, *_):
        _on[0] = self.was

    def __call__(self, f):
        def g(*a, **k):
            with type(self)(self.to):
                return f(*a, **k)
        g.__name__ = getattr(f, "__name__", "function")
        return g


def no_grad(f=None):
    return _Switch(False) if f is None else _Switch(False)(f)


inference_mode = no_grad


def enable_grad():
    return _Switch(True)


def is_grad_enabled():
    return _on[0]


# ---------------------------------------------------------------- the tensor

def _fit(g, shape):
    """The slope of something that was stretched (broadcast) is added up again."""
    while g.ndim > len(shape):
        g = g.sum(0)
    for i, n in enumerate(shape):
        if n == 1 and g.shape[i] != 1:
            g = g.sum(i, keepdims=True)
    return g


def _type_of(a, b):
    """The type of a result: a plain number doesn't change a float32 into a float64, and floats beat whole numbers."""
    if not isinstance(b, Tensor):
        if isinstance(b, _py["bool"]) or a.dtype.np.kind == "f":
            return a.dtype.np
        return np.dtype("float32") if isinstance(b, (_py["float"], np.floating)) else np.dtype("int64") if a.dtype is bool else a.dtype.np
    x, y = a.dtype.np, b.dtype.np
    i, j = _RANK[x.kind], _RANK[y.kind]
    if i != j:
        return x if i > j else y
    if (a._a.ndim == 0) != (b._a.ndim == 0):
        return y if a._a.ndim == 0 else x
    return np.promote_types(x, y)


_RANK = {"b": 0, "u": 1, "i": 1, "f": 2}


def _common(tensors):
    """The type that fits several tensors."""
    kinds = {t._a.dtype for t in tensors}
    top = _py["max"](_RANK[k.kind] for k in kinds)
    return np.result_type(*[k for k in kinds if _RANK[k.kind] == top])


def _wide(a):
    """Python in a browser has short whole numbers. PyTorch's are always int64."""
    return a.astype("int64") if a.dtype == np.dtype("int32") and np.dtype(_py["int"]).itemsize == 4 else a


def _raw(v):
    return v._a if isinstance(v, Tensor) else v


def _axis(dim):
    return tuple(dim) if isinstance(dim, (list, tuple)) else dim


def _index(i):
    if isinstance(i, tuple):
        return tuple(_index(v) for v in i)
    if isinstance(i, slice) and i.step is not None and i.step <= 0:
        raise ValueError("step must be greater than zero")
    return i._a if isinstance(i, Tensor) else np.asarray(i) if isinstance(i, list) else i


def _axis_too(f):
    """Like the real one, functions with a dim also understand numpy's axis and keepdims."""
    def g(*a, axis=None, keepdims=None, **k):
        if axis is not None:
            k["dim"] = axis
        if keepdims is not None:
            k["keepdim"] = keepdims
        return f(*a, **k)
    g.__name__ = g.__qualname__ = f.__name__
    return g


def _shape(size):
    size = size[0] if len(size) == 1 and isinstance(size[0], (list, tuple)) else size
    return tuple(_py["int"](n) for n in size)


class Tensor:
    __array_priority__ = 1000
    __hash__ = object.__hash__

    def __init__(self, data=(), *more, requires_grad=False):
        if more or isinstance(data, _py["int"]) and not isinstance(data, _py["bool"]):
            data = np.zeros((data,) + more, "float32")  # torch.Tensor(2, 3) is a tensor of that size
        self._a = np.asarray(_plain(data), dtype="float32") if not isinstance(data, np.ndarray) else data
        self.grad, self._requires, self._back, self._from, self._op, self._used = None, requires_grad, None, (), "", False
        self._v, self._view, self._spoiled = [0], False, False  # _v counts the changes. Views of the same numbers share it.

    @staticmethod
    def _new(a, op="", parents=(), back=None):
        t = Tensor(np.asarray(a))
        if _on[0] and back is not None and _py["any"](p.requires_grad for p in parents):
            t._requires, t._back, t._op = True, back, op + "Backward0"
            t._from = tuple((p, p._v[0]) for p in parents)
        return t

    def _same_numbers(self, a):
        """Another tensor that looks at the numbers of this one."""
        t = Tensor(a)
        t._v = self._v
        return t

    # what it is
    shape = property(lambda s: Size(s._a.shape))
    ndim = property(lambda s: s._a.ndim)
    dtype = property(lambda s: _TYPES[s._a.dtype])
    device = property(lambda s: device("cpu"))
    T = property(lambda s: s.permute(*reversed(range(s.ndim))))
    is_leaf = property(lambda s: s._back is None)
    grad_fn = property(lambda s: f"<{s._op}>" if s._back else None)

    @property
    def requires_grad(self):
        return self._requires

    @requires_grad.setter
    def requires_grad(self, on):
        self.requires_grad_(on)

    @property
    def data(self):
        return Tensor(self._a)

    @data.setter
    def data(self, other):
        self._a = other._a

    def requires_grad_(self, on=True):
        if on and self._a.dtype.kind != "f":
            raise RuntimeError("Only Tensors of floating point and complex dtype can require gradients")
        self._requires = on
        return self

    def size(self, dim=None):
        return self.shape if dim is None else self.shape[dim]

    def dim(self): return self.ndim
    def numel(self): return self._a.size
    def __len__(self):
        if not self.ndim:
            raise TypeError("len() of a 0-d tensor")
        return len(self._a)
    def __repr__(self): return _text(self)
    def __format__(self, spec): return format(self.item(), spec) if not self.ndim else object.__format__(self, spec)

    def __iter__(self):
        if not self.ndim:
            raise TypeError("iteration over a 0-d tensor")
        return (self[i] for i in range(len(self)))

    def __bool__(self):
        if self._a.size != 1:
            raise RuntimeError("Boolean value of Tensor with more than one value is ambiguous")
        return _py["bool"](self._a.item())

    def item(self):
        if self._a.size != 1:
            raise RuntimeError(f"a Tensor with {self._a.size} elements cannot be converted to Scalar")
        return self._a.item()

    def __float__(self): return _py["float"](self.item())
    def __int__(self): return _py["int"](self.item())
    def __index__(self): return self.item().__index__()
    def tolist(self): return self._a.tolist()

    def numpy(self):
        if self.requires_grad:
            raise RuntimeError("Can't call numpy() on Tensor that requires grad. Use tensor.detach().numpy() instead.")
        return self._a

    def __array__(self, dtype=None, copy=None):
        a = self.numpy()
        return a if dtype is None else a.astype(dtype)

    # copies and types
    def detach(self): return self._same_numbers(self._a)
    def cpu(self): return self
    def contiguous(self): return self if self._a.flags.c_contiguous else self._move(self._a.copy("C"), "Contiguous", lambda g: g)
    def clone(self): return Tensor._new(self._a.copy(), "Clone", (self,), lambda g: (g,))

    def to(self, what=None, *_, dtype=None, device=None):
        what = dtype or what
        if isinstance(what, Tensor):
            what = what.dtype
        if not isinstance(what, globals()["dtype"]):
            globals()["device"](what or device or "cpu")
            return self
        if what is self.dtype:
            return self
        old = self._a.dtype
        return Tensor._new(self._a.astype(what.np), "ToCopy", (self,) if what.np.kind == "f" else (), lambda g: (g.astype(old),))

    type = to
    def float(self): return self.to(float32)
    def double(self): return self.to(float64)
    def long(self): return self.to(int64)
    def int(self): return self.to(int32)
    def bool(self): return self.to(bool)

    # sums with two sides
    def _two(self, other, f, op, back, floats=False):
        if not isinstance(other, (Tensor, _py["int"], _py["float"], np.number, np.ndarray)):
            return NotImplemented
        if isinstance(other, np.ndarray):
            other = Tensor(other)
        kind = _type_of(self, other)
        if floats and kind.kind != "f":
            kind = np.dtype("float32")
        a, b = self._a.astype(kind, copy=False), np.asarray(_raw(other)).astype(kind, copy=False)
        try:
            with np.errstate(all="ignore"):
                out = f(a, b)
        except ValueError:
            for i in range(1, _py["min"](a.ndim, b.ndim) + 1):
                if a.shape[-i] != b.shape[-i] and 1 not in (a.shape[-i], b.shape[-i]):
                    raise RuntimeError(f"The size of tensor a ({a.shape[-i]}) must match the size of tensor b ({b.shape[-i]}) at non-singleton dimension {_py['max'](a.ndim, b.ndim) - i}") from None
            raise
        many = isinstance(other, Tensor)

        def go(g):
            with np.errstate(all="ignore"):
                ga, gb = back(g, a, b, out)
            return (_fit(ga, a.shape), _fit(gb, b.shape)) if many else (_fit(ga, a.shape),)
        return Tensor._new(out.astype(kind, copy=False), op, (self, other) if many else (self,), go)

    def __add__(self, o): return self._two(o, np.add, "Add", lambda g, a, b, y: (g, g))
    def __sub__(self, o):
        flags = [isinstance(self, Tensor) and self.dtype is bool, isinstance(o, _py["bool"]) or isinstance(o, Tensor) and o.dtype is bool]
        if _py["all"](flags):
            raise RuntimeError("Subtraction, the `-` operator, with two bool tensors is not supported. Use the `^` or `logical_xor()` operator instead.")
        if _py["any"](flags):
            raise RuntimeError("Subtraction, the `-` operator, with a bool tensor is not supported. If you are trying to invert a mask, use the `~` or `logical_not()` operator instead.")
        return self._two(o, np.subtract, "Sub", lambda g, a, b, y: (g, -g))
    def __mul__(self, o): return self._two(o, np.multiply, "Mul", lambda g, a, b, y: (g * b, g * a))
    def __truediv__(self, o): return self._two(o, np.divide, "Div", lambda g, a, b, y: (g / b, -g * a / (b * b)), True)

    def __pow__(self, o):
        def back(g, a, b, y):
            with np.errstate(all="ignore"):
                return g * b * np.where(b == 0, 0, a ** np.where(b == 0, 1, b - 1)), g * y * np.log(np.where(a > 0, a, 1))
        return self._two(o, np.power, "Pow", back)

    def _swap(self, o): return Tensor(np.asarray(o, _type_of(self, o)))
    def __radd__(self, o): return self + o
    def __rmul__(self, o): return self * o
    def __rsub__(self, o):
        if self.dtype is bool or isinstance(o, _py["bool"]):
            return self - (o if self.dtype is bool else True)  # says why not
        t = self._swap(o) - self
        t._op = t._op and "RsubBackward1"
        return t
    def __rtruediv__(self, o): return self._swap(o) / self
    def __rpow__(self, o): return self._swap(o) ** self
    def __rfloordiv__(self, o): return self._swap(o) // self
    def __rmod__(self, o): return self._swap(o) % self
    def _no_zero(self, o):
        if _type_of(self, o).kind != "f" and not np.all(_raw(o)):
            raise RuntimeError("ZeroDivisionError")

    def __floordiv__(self, o):
        self._no_zero(o)
        return self.detach()._two(o.detach() if isinstance(o, Tensor) else o, np.floor_divide, "", None)

    def __mod__(self, o):
        self._no_zero(o)
        return self._two(o, np.mod, "Remainder", lambda g, a, b, y: (g, -g * np.floor(a / b)))
    def __neg__(self):
        if self.dtype is bool:
            raise RuntimeError("Negation, the `-` operator, on a bool tensor is not supported. If you are trying to invert a mask, use the `~` or `logical_not()` operator instead.")
        return Tensor._new(-self._a, "Neg", (self,), lambda g: (-g,))
    add, sub, mul, div, pow, neg = __add__, __sub__, __mul__, __truediv__, __pow__, __neg__

    def _ask(self, o, f):
        if not isinstance(o, (Tensor, _py["int"], _py["float"], np.number, np.ndarray)):
            return NotImplemented
        try:
            return Tensor(np.asarray(f(self._a, _raw(o))))
        except ValueError:
            return self.detach() - o  # says which sizes don't fit

    def __eq__(self, o): return self._ask(o, np.equal)
    def __ne__(self, o): return self._ask(o, np.not_equal)
    def __lt__(self, o): return self._ask(o, np.less)
    def __le__(self, o): return self._ask(o, np.less_equal)
    def __gt__(self, o): return self._ask(o, np.greater)
    def __ge__(self, o): return self._ask(o, np.greater_equal)
    eq, ne, lt, le, gt, ge = __eq__, __ne__, __lt__, __le__, __gt__, __ge__
    def __and__(self, o): return Tensor(np.asarray(self._a & _raw(o)))
    def __or__(self, o): return Tensor(np.asarray(self._a | _raw(o)))
    def __invert__(self): return Tensor(np.asarray(~self._a))

    def __matmul__(self, o):
        if not isinstance(o, Tensor):
            return NotImplemented
        a, b = self._a, o._a
        if not a.ndim or not b.ndim:
            raise RuntimeError("both arguments to matmul need to be at least 1D, but they are %dD and %dD" % (a.ndim, b.ndim))
        if a.dtype != b.dtype and a.ndim == b.ndim == 1:
            raise RuntimeError(f"dot : expected both vectors to have same dtype, but found {_NAMES[self.dtype.name]} and {_NAMES[o.dtype.name]}")
        if a.dtype != b.dtype:
            raise RuntimeError(f"expected m1 and m2 to have the same dtype, but got: {self.dtype.word} != {o.dtype.word}")
        if a.shape[-1] != b.shape[-2 if b.ndim > 1 else 0]:
            if a.ndim == 1 and b.ndim == 1:
                raise RuntimeError(f"inconsistent tensor size, expected tensor [{a.shape[0]}] and src [{b.shape[0]}] to have the same number of elements, but got {a.shape[0]} and {b.shape[0]} elements respectively")
            if b.ndim == 1:
                raise RuntimeError(f"size mismatch, got input ({a.shape[0]}), mat ({a.shape[0]}x{a.shape[1]}), vec ({b.shape[0]})")
            rows = (1, a.shape[0]) if a.ndim == 1 else (math.prod(a.shape[:-1]), a.shape[-1])
            raise RuntimeError(f"{'mm: ' if a.ndim == b.ndim == 2 else ''}mat1 and mat2 shapes cannot be multiplied ({rows[0]}x{rows[1]} and {b.shape[-2]}x{b.shape[-1]})")

        def back(g):
            A, B = a[None, :] if a.ndim == 1 else a, b[:, None] if b.ndim == 1 else b
            G = g
            if a.ndim == 1:
                G = np.expand_dims(G, -2 if b.ndim > 1 else -1)
            if b.ndim == 1:
                G = np.expand_dims(G, -1)
            return (_fit(G @ np.swapaxes(B, -1, -2), A.shape).reshape(a.shape) if self.requires_grad else None,
                    _fit(np.swapaxes(A, -1, -2) @ G, B.shape).reshape(b.shape) if o.requires_grad else None)
        return Tensor._new(a @ b, "Mm" if a.ndim == b.ndim == 2 else "Dot" if a.ndim == b.ndim == 1 else "Mv" if b.ndim == 1 else "Matmul", (self, o), back)

    matmul = mm = dot = __matmul__

    # one number in, one number out
    def _each(self, f, op, slope):
        a = self._a if self._a.dtype.kind == "f" else self._a.astype("float32")
        with np.errstate(all="ignore"):
            y = np.asarray(f(a), a.dtype)

        def back(g):
            with np.errstate(all="ignore"):
                return (np.asarray(g * slope(a, y), a.dtype),)
        return Tensor._new(y, op, (self,), back)

    def exp(self): return self._each(np.exp, "Exp", lambda a, y: y)
    def log(self): return self._each(np.log, "Log", lambda a, y: 1 / a)
    def sqrt(self): return self._each(np.sqrt, "Sqrt", lambda a, y: 0.5 / y)
    def sin(self): return self._each(np.sin, "Sin", lambda a, y: np.cos(a))
    def cos(self): return self._each(np.cos, "Cos", lambda a, y: -np.sin(a))
    def tanh(self): return self._each(np.tanh, "Tanh", lambda a, y: 1 - y * y)
    def sigmoid(self): return self._each(lambda a: np.where(a >= 0, 1 / (1 + np.exp(-np.abs(a))), 1 - 1 / (1 + np.exp(-np.abs(a)))), "Sigmoid", lambda a, y: y * (1 - y))

    def _keep(self, y, op, slope):
        return Tensor._new(y, op, (self,), lambda g: (g * slope,))

    def relu(self): return self._keep(np.maximum(self._a, 0), "Relu", self._a > 0)
    def abs(self): return self._keep(np.abs(self._a), "Abs", np.sign(self._a))
    __abs__ = abs
    def square(self): return self ** 2

    def clamp(self, min=None, max=None):
        if self._a.dtype.kind != "f" and (isinstance(min, _py["float"]) or isinstance(max, _py["float"])):
            return self.float().clamp(min, max)
        ok = np.ones(self._a.shape, "bool") if min is None else self._a > min
        ok = ok if max is None else ok & (self._a < max)
        return self._keep(np.clip(self._a, min, max).astype(self._a.dtype), "Clamp", ok)

    clip = clamp

    def round(self, decimals=0): return self._keep(np.round(self._a, decimals), "Round", 0) if self._a.dtype.kind == "f" else self.clone()
    def floor(self): return self._keep(np.floor(self._a), "Floor", 0) if self._a.dtype.kind == "f" else self.clone()
    def ceil(self): return self._keep(np.ceil(self._a), "Ceil", 0) if self._a.dtype.kind == "f" else self.clone()
    def sign(self): return self._keep(np.sign(self._a), "Sign", 0)
    def isnan(self): return Tensor(np.asarray(np.isnan(self._a)))

    # many numbers in, fewer out
    @_axis_too
    def sum(self, dim=None, keepdim=False):
        a, dim = self._a, _axis(dim)
        self._check_dim(dim)
        y = a.sum(axis=dim, keepdims=keepdim, dtype=a.dtype if a.dtype.kind == "f" else "int64")

        def back(g):
            return (np.broadcast_to(g if keepdim or dim is None else np.expand_dims(g, dim), a.shape).astype(a.dtype),)
        return Tensor._new(y, "Sum", (self,), back)

    def _check_dim(self, dim):
        for d in dim if isinstance(dim, tuple) else () if dim is None else (dim,):
            n = _py["max"](1, self.ndim)
            if not -n <= d < n:
                raise IndexError(f"Dimension out of range (expected to be in range of [{-n}, {n - 1}], but got {d})")

    @_axis_too
    def mean(self, dim=None, keepdim=False):
        if self._a.dtype.kind != "f":
            raise NotImplementedError(f"mean(): could not infer output dtype. Input dtype must be either a floating point or complex dtype. Got: {_NAMES[self.dtype.name]}")
        t = self.sum(dim, keepdim)
        n = self._a.size / _py["max"](1, t._a.size)
        y = Tensor._new((t._a / np.asarray(n or np.nan, t._a.dtype)), "Mean", t._from and (self,), (lambda g: (t._back(g)[0] / np.asarray(n, g.dtype),)) if t._back else None)
        return y

    @_axis_too
    def var(self, dim=None, keepdim=False, correction=1, unbiased=True):
        n = self._a.size if dim is None else math.prod(self._a.shape[d] for d in (_axis(dim) if isinstance(_axis(dim), tuple) else (dim,)))
        correction = correction if unbiased else 0
        d = self - self.mean(dim, True) if dim is not None else self - self.mean()
        t = (d * d).sum(dim, keepdim) / (n - correction if n > correction else math.nan)
        t._op = t._op and "VarBackward0"
        return t

    @_axis_too
    def std(self, dim=None, keepdim=False, correction=1, unbiased=True):
        t = self.var(dim, keepdim, correction, unbiased).sqrt()
        t._op = t._op and "StdBackward0"
        return t

    def _best(self, dim, keepdim, arg, name):
        a = self._a
        if a.size == 0:
            raise RuntimeError(f"{name}(): Expected reduction dim to be specified for input.numel() == 0. Specify the reduction dim with the 'dim' argument.")
        if dim is None:
            i = arg(a)
            y = a.reshape(-1)[i]
            same = a == y

            def back(g):
                return (np.asarray(g * same / same.sum(), a.dtype),)
            t = Tensor._new(y, name.title(), (self,), back)
            t._op = t._op and name.title() + "Backward1"
            return t
        self._check_dim(dim)
        i = np.expand_dims(arg(a, axis=dim), dim)
        y = np.take_along_axis(a, i, dim)

        def back(g):
            out = np.zeros_like(a)
            np.put_along_axis(out, i, g if keepdim else np.expand_dims(g, dim), dim)
            return (out,)
        values, places = (y, i) if keepdim else (y.squeeze(dim), i.squeeze(dim))
        return _PAIRS[name](Tensor._new(values, name.title(), (self,), back), Tensor(np.asarray(places, "int64")))

    @_axis_too
    def max(self, dim=None, keepdim=False):
        return maximum(self, dim) if isinstance(dim, Tensor) else self._best(dim, keepdim, np.argmax, "max")

    @_axis_too
    def min(self, dim=None, keepdim=False):
        return minimum(self, dim) if isinstance(dim, Tensor) else self._best(dim, keepdim, np.argmin, "min")

    @_axis_too
    def argmax(self, dim=None, keepdim=False):
        self._check_dim(dim)
        return Tensor(np.asarray(self._a.argmax(axis=dim, keepdims=keepdim if dim is not None else False), "int64"))
    @_axis_too
    def argmin(self, dim=None, keepdim=False):
        self._check_dim(dim)
        return Tensor(np.asarray(self._a.argmin(axis=dim, keepdims=keepdim if dim is not None else False), "int64"))
    @_axis_too
    def all(self, dim=None, keepdim=False): return Tensor(np.asarray(self._a.astype("bool").all(axis=dim, keepdims=keepdim)))
    @_axis_too
    def any(self, dim=None, keepdim=False): return Tensor(np.asarray(self._a.astype("bool").any(axis=dim, keepdims=keepdim)))

    def norm(self):
        if self._a.dtype.kind != "f":
            raise RuntimeError(f"linalg.vector_norm: Expected a floating point or complex tensor as input. Got {_NAMES[self.dtype.name]}")
        y = np.asarray(np.sqrt((self._a * self._a).sum()), self._a.dtype)
        return Tensor._new(y, "LinalgVectorNorm", (self,), lambda g: (g * self._a / y if y else np.zeros_like(self._a),))

    def argsort(self, dim=-1, descending=False):
        return self.sort(dim, descending)[1]

    def _picked(self, i, dim, name):
        def back(g):
            out = np.zeros_like(self._a)
            np.put_along_axis(out, i, g, dim)
            return (out,)
        return _PAIRS[name](Tensor._new(np.take_along_axis(self._a, i, dim), name.title(), (self,), back), Tensor(i.astype("int64")))

    def sort(self, dim=-1, descending=False, _most=None):
        if not self.ndim:
            return self.unsqueeze(0).sort(0, descending, _most) if _most else _PAIRS["sort"](self.clone(), tensor(0))
        self._check_dim(dim)
        i = np.argsort(self._a, axis=dim, kind="stable") if not descending else self._a.shape[dim] - 1 - np.flip(np.argsort(np.flip(self._a, dim), axis=dim, kind="stable"), dim)
        if _most is None:
            return self._picked(i, dim, "sort")
        if not 0 <= _most <= self._a.shape[dim]:
            raise RuntimeError("selected index k out of range")
        return self._picked(np.take(i, range(_most), dim), dim, "topk")

    def topk(self, k, dim=-1, largest=True): return self.sort(dim, largest, k)

    # the same numbers in another shape
    def _move(self, y, op, back):
        t = Tensor._new(y, op, (self,), lambda g: (back(g),))
        if np.may_share_memory(t._a, self._a):
            t._v, t._view = self._v, True
        return t

    def reshape(self, *size, _op="Reshape"):
        size = _shape(size)
        try:
            y = self._a.reshape(size)
        except ValueError:
            raise RuntimeError(f"shape '{list(size)}' is invalid for input of size {self._a.size}") from None
        if _op == "View" and y.size and not np.may_share_memory(y, self._a):
            raise RuntimeError("view size is not compatible with input tensor's size and stride (at least one dimension spans across two contiguous subspaces). Use .reshape(...) instead.")
        return self._move(y, _op, lambda g: g.reshape(self._a.shape))

    def view(self, *size): return self.reshape(*size, _op="View")

    def flatten(self, start_dim=0, end_dim=-1):
        n = self.ndim
        self._check_dim(start_dim), self._check_dim(end_dim)
        s, e = start_dim % n if n else 0, end_dim % n if n else 0
        return self.reshape(self._a.shape[:s] + (-1,) + self._a.shape[e + 1:]) if n else self.reshape(1)

    def permute(self, *dims):
        dims = _shape(dims)
        return self._move(self._a.transpose(dims), "Permute", lambda g: g.transpose(np.argsort(dims)))

    def transpose(self, a, b):
        return self._move(np.swapaxes(self._a, a, b), "Transpose", lambda g: np.swapaxes(g, a, b))

    def t(self): return self.transpose(0, 1) if self.ndim == 2 else self
    def unsqueeze(self, dim): return self._move(np.expand_dims(self._a, dim), "Unsqueeze", lambda g: g.reshape(self._a.shape))

    def squeeze(self, dim=None):
        y = self._a.squeeze() if dim is None else self._a.squeeze(dim) if self._a.shape[dim] == 1 else self._a
        return self._move(y, "Squeeze", lambda g: g.reshape(self._a.shape))

    def expand(self, *size):
        size = _shape(size)
        size = tuple(self._a.shape[i - len(size)] if n == -1 else n for i, n in enumerate(size))
        return self._move(np.broadcast_to(self._a, size), "Expand", lambda g: _fit(g, self._a.shape))

    def repeat(self, *n):
        if self.requires_grad:
            raise NotImplementedError("repeat with slopes isn't in this kit's small PyTorch")
        return Tensor(np.tile(self._a, _shape(n)))

    def __getitem__(self, i):
        i = _index(i)
        try:
            many = i if isinstance(i, tuple) else (i,)
            y = self._a[many if _py["any"](k is Ellipsis for k in many) else (*many, ...)]  # "..." keeps one number a view
        except IndexError as e:
            raise IndexError(str(e).replace("axis", "dimension")) from None

        def back(g):
            out = np.zeros_like(self._a)
            np.add.at(out, i, g)
            return out
        return self._move(np.asarray(y), "Slice" if isinstance(i, slice) else "Select" if _py["all"](isinstance(k, _py["int"]) for k in (i if isinstance(i, tuple) else (i,))) else "Index", back)

    # changing a tensor in place
    def _write(self, a):
        if self.requires_grad and _on[0]:
            if self._back is None:
                raise RuntimeError("a leaf Variable that requires grad is being used in an in-place operation.")
            raise NotImplementedError("Changing part of a calculated tensor isn't in this kit's small PyTorch. Make a new one instead.")
        self._a[...] = _raw(a)
        self._v[0] += 1
        return self

    def __setitem__(self, i, v):
        if (self.requires_grad or isinstance(v, Tensor) and v.requires_grad) and _on[0]:
            self._write(self)
            raise NotImplementedError("Putting a value with slopes into a tensor isn't in this kit's small PyTorch. Use torch.stack instead.")
        if isinstance(v, (list, tuple)):
            raise TypeError(f"can't assign a {type(v).__name__} to a torch.{_NAMES[self.dtype.name]}Tensor")
        try:
            self._a[_index(i)] = _raw(v)
        except IndexError as e:
            raise IndexError(str(e).replace("axis", "dimension")) from None
        except ValueError:
            raise RuntimeError(f"The expanded size of the tensor doesn't match: {list(_raw(v).shape)} doesn't fit into {list(self[i].shape)}") from None
        self._v[0] += 1

    def _change(self, f, o):
        """t += o and its friends: the same tensor gets new numbers."""
        links = _on[0] and (self.requires_grad or isinstance(o, Tensor) and o.requires_grad)
        if links and self.requires_grad and self._back is None:
            self._write(self)  # says why not
        if links and self._view:
            raise NotImplementedError("Changing part of a calculated tensor isn't in this kit's small PyTorch. Make a new one instead.")
        old = Tensor(self._a.copy() if links else self._a)
        if links:  # total += loss: the old total becomes a link in the chain
            old._requires, old._back, old._from, old._op, old._used = self._requires, self._back, self._from, self._op, self._used
            old._spoiled = self._op[:-9] in _SAVES_RESULT or self._op == "PowBackward0" and len(self._from) > 1  # its slope needs the numbers that are about to change
        new = f(old, old if o is self else o)
        if new is NotImplemented:
            return new
        if _RANK[new._a.dtype.kind] > _RANK[self._a.dtype.kind]:
            raise RuntimeError(f"result type {_NAMES[new.dtype.name]} can't be cast to the desired output type {_NAMES[self.dtype.name]}")
        if new._a.shape != self._a.shape:
            raise RuntimeError(f"output with shape {list(self._a.shape)} doesn't match the broadcast shape {list(new._a.shape)}")
        self._a[...] = new._a
        self._v[0] += 1
        if links:
            self._requires, self._back, self._from, self._op, self._used = new._requires, new._back, new._from, new._op, False
        return self

    def __iadd__(self, o): return self._change(Tensor.__add__, o)
    def __isub__(self, o): return self._change(Tensor.__sub__, o)
    def __imul__(self, o): return self._change(Tensor.__mul__, o)
    def __itruediv__(self, o): return self._change(Tensor.__truediv__, o)
    def __ifloordiv__(self, o): return self._change(Tensor.__floordiv__, o)
    def __imod__(self, o): return self._change(Tensor.__mod__, o)
    def __ipow__(self, o): return self._change(Tensor.__pow__, o)
    def __iand__(self, o): return self._change(Tensor.__and__, o)
    def __ior__(self, o): return self._change(Tensor.__or__, o)
    def add_(self, o, alpha=1): return self._change(Tensor.__add__, o * alpha if alpha != 1 else o)
    def sub_(self, o, alpha=1): return self._change(Tensor.__sub__, o * alpha if alpha != 1 else o)
    def mul_(self, o): return self._change(Tensor.__mul__, o)
    def div_(self, o): return self._change(Tensor.__truediv__, o)
    def zero_(self): return self._write(0)
    def fill_(self, v): return self._write(v)
    def copy_(self, v): return self._write(v)
    def normal_(self, mean=0, std=1): return self._write(_rng[0].normal(mean, std, self._a.shape))
    def uniform_(self, a=0, b=1): return self._write(_rng[0].uniform(a, b, self._a.shape))

    # slopes
    def backward(self, gradient=None, retain_graph=False):
        if not self.requires_grad:
            raise RuntimeError("element 0 of tensors does not require grad and does not have a grad_fn")
        if gradient is None and self._a.size != 1:
            raise RuntimeError("grad can be implicitly created only for scalar outputs")
        order, seen, stack = [], set(), [(self, False)]
        while stack:
            t, done = stack.pop()
            if done:
                order.append(t)
            elif id(t) not in seen:
                seen.add(id(t))
                if t._used:
                    raise RuntimeError("Trying to backward through the graph a second time (or directly access saved tensors after they have already been freed). Saved intermediate values of the graph are freed when you call .backward() or autograd.grad(). Specify retain_graph=True if you need to backward through the graph a second time or if you need to access saved tensors after calling backward.")
                stack.append((t, True))
                for p, version in t._from:
                    if p._v[0] != version or p._spoiled:
                        raise RuntimeError("one of the variables needed for gradient computation has been modified by an inplace operation")
                    if p.requires_grad:
                        stack.append((p, False))
        slopes = {id(self): np.ones_like(self._a) if gradient is None else np.asarray(_raw(gradient), self._a.dtype)}
        for t in reversed(order):
            g = slopes.pop(id(t), None)
            if g is None:
                continue
            if t._back is None:
                if t.grad is None:
                    t.grad = Tensor(np.array(g, t._a.dtype))
                else:
                    t.grad._a[...] += g
                continue
            for (p, _), gp in zip(t._from, t._back(g)):
                if p.requires_grad:
                    slopes[id(p)] = slopes[id(p)] + gp if id(p) in slopes else gp
            if not retain_graph:  # let go of the numbers it kept
                t._used, t._back, t._from = True, _gone, ()

    def __getattr__(self, name):
        if name.startswith("__") or name in _SLOTS:
            raise AttributeError(name)
        raise AttributeError(f"'Tensor' object has no attribute '{name}' in this kit's small PyTorch", name=name, obj=self)

    def __deepcopy__(self, memo):
        t = type(self).__new__(type(self))
        t.__dict__.update(self.__dict__, _a=self._a.copy(), _v=[0], _view=False, grad=None if self.grad is None else Tensor(self.grad._a.copy()), _back=None, _from=())
        return t


_SLOTS = {"_a", "grad", "_requires", "_back", "_from", "_op", "_used", "_v", "_view", "_spoiled"}
_SAVES_RESULT = {"Exp", "Sqrt", "Std", "Tanh", "Sigmoid", "Softmax", "LogSoftmax", "Relu", "LinalgVectorNorm"}


def _gone(g):
    return ()


class _Pair:
    def __init__(self, name):
        self.make = namedtuple(name, "values indices")
        self.make.__repr__ = lambda s: f"torch.return_types.{name}(\nvalues={s[0]!r},\nindices={s[1]!r})"

    def __call__(self, *a):
        return self.make(*a)


_PAIRS = {n: _Pair(n) for n in ("max", "min", "sort", "topk")}


# ---------------------------------------------------------------- making tensors

_rng = [np.random.default_rng(0)]


def manual_seed(n):
    _rng[0] = np.random.default_rng(n)



def _fresh(n=None):
    """A new run of a program starts with its own luck."""
    _on[0] = True
    _rng[0] = np.random.default_rng(None if n is None else n % 2 ** 32)


def _plain(v):
    """Lists may hold tensors with one number."""
    if isinstance(v, Tensor):
        return v._a
    if isinstance(v, (list, tuple)):
        if _py["any"](isinstance(x, Tensor) and x._a.size != 1 for x in v):
            raise ValueError("only one element tensors can be converted to Python scalars")
        return [x._a.item() if isinstance(x, Tensor) else _plain(x) for x in v]
    return v


def _depth(v, i=0):
    if isinstance(v, (list, tuple)) and v and _py["any"](isinstance(x, (list, tuple)) for x in v):
        n = [len(x) if isinstance(x, (list, tuple)) else None for x in v]
        for j, m in enumerate(n):
            if m != n[0]:
                raise ValueError(f"expected sequence of length {n[0]} at dim {i + 1} (got {m})")
        for x in v:
            _depth(x, i + 1)


def _kind(t):
    """dtype=float works too, with Python's own float (which is a float64)."""
    return t if isinstance(t, globals()["dtype"]) else {_py["float"]: float64, _py["int"]: int64, _py["bool"]: bool}[t]


def tensor(data, dtype=None, requires_grad=False, device=None):
    if isinstance(data, str):
        raise TypeError("new(): invalid data type 'str'")
    _depth(data)
    plain = _plain(data)
    a = _wide(np.array(plain))
    if a.dtype.kind in "US":
        raise ValueError("too many dimensions 'str'")
    if a.dtype.kind == "O":
        raise RuntimeError("Could not infer dtype of " + type(a.flat[0]).__name__ if a.size else "empty")
    if dtype is not None:
        a = a.astype(_kind(dtype).np)
    elif a.dtype == "float64" and not isinstance(data, np.ndarray) and not isinstance(data, np.generic):
        a = a.astype("float32")
    elif a.dtype not in _TYPES or a.dtype.kind == "i" and not isinstance(data, (np.ndarray, np.generic)):
        a = a.astype("int64" if a.dtype.kind in "iu" else "float32")
    t = Tensor(a)
    return t.requires_grad_() if requires_grad else t


def as_tensor(data, dtype=None):
    return data if isinstance(data, Tensor) and dtype is None else data.to(dtype) if isinstance(data, Tensor) else tensor(data, dtype)


def from_numpy(a):
    if not isinstance(a, np.ndarray):
        raise TypeError(f"expected np.ndarray (got {type(a).__name__})")
    if a.dtype not in _TYPES:
        raise TypeError(f"can't convert np.ndarray of type numpy.{a.dtype}")
    return Tensor(_wide(a))


def _made(a, dtype, requires_grad, base=float32):
    t = Tensor(np.asarray(a).astype(_kind(dtype or base).np))
    return t.requires_grad_() if requires_grad else t


def zeros(*size, dtype=None, requires_grad=False, device=None): return _made(np.zeros(_shape(size)), dtype, requires_grad)
def ones(*size, dtype=None, requires_grad=False, device=None): return _made(np.ones(_shape(size)), dtype, requires_grad)
def full(size, fill_value, dtype=None, requires_grad=False): return _made(np.full(_shape((size,)), fill_value), dtype, requires_grad, _TYPES[np.dtype("bool" if isinstance(fill_value, _py["bool"]) else "int64" if isinstance(fill_value, _py["int"]) else "float32")])
def rand(*size, dtype=None, requires_grad=False, device=None, generator=None): return _made(_rng[0].random(_shape(size)), dtype, requires_grad)
def randn(*size, dtype=None, requires_grad=False, device=None, generator=None): return _made(_rng[0].standard_normal(_shape(size)), dtype, requires_grad)
def eye(n, m=None, dtype=None): return _made(np.eye(n, m), dtype, False)
def zeros_like(t, dtype=None): return _made(np.zeros(t._a.shape), dtype, False, t.dtype)
def ones_like(t, dtype=None): return _made(np.ones(t._a.shape), dtype, False, t.dtype)
def rand_like(t): return rand(t.shape)
def randn_like(t): return randn(t.shape)
def randperm(n): return Tensor(_rng[0].permutation(n).astype("int64"))
def linspace(start, end, steps, dtype=None, requires_grad=False): return _made(np.linspace(start, end, steps), dtype, requires_grad)


def randint(low, high=None, size=None, dtype=None):
    if isinstance(high, (tuple, list)):
        low, high, size = 0, low, high
    if size is None:
        raise TypeError("randint() needs a size, like torch.randint(0, 10, (5,))")
    return _made(_rng[0].integers(low, high, tuple(size)), dtype, False, int64)


def arange(start, end=None, step=1, dtype=None, requires_grad=False):
    if end is None:
        start, end = 0, start
    whole = _py["all"](isinstance(v, _py["int"]) for v in (start, end, step))
    return _made(np.arange(start, end, step), dtype, requires_grad, int64 if whole else float32)


# ---------------------------------------------------------------- functions on tensors

@_axis_too
def cat(tensors, dim=0):
    tensors = tuple(tensors)
    try:
        y = np.concatenate([t._a for t in tensors], dim).astype(_common(tensors), copy=False)
    except ValueError:
        raise RuntimeError(f"Sizes of tensors must match except in dimension {dim}. " + " and ".join(str(list(t.shape)) for t in tensors[:3])) from None
    ends = np.cumsum([t._a.shape[dim] for t in tensors])[:-1]
    return Tensor._new(y, "Cat", tensors, lambda g: np.split(g, ends, dim))


@_axis_too
def stack(tensors, dim=0):
    tensors = tuple(tensors)
    for t in tensors:
        if t.shape != tensors[0].shape:
            raise RuntimeError(f"stack expects each tensor to be equal size, but got {list(tensors[0].shape)} at entry 0 and {list(t.shape)} at entry {[x is t for x in tensors].index(True)}")
    y = np.stack([t._a for t in tensors], dim).astype(_common(tensors), copy=False)
    return Tensor._new(y, "Stack", tensors, lambda g: [np.take(g, i, dim) for i in range(len(tensors))])


def where(condition, a=None, b=None):
    if a is None:
        return tuple(Tensor(i.astype("int64")) for i in np.nonzero(condition._a))
    if condition.dtype is not bool:
        raise RuntimeError(f"where expected condition to be a boolean tensor, but got a tensor of type {condition.dtype.name}")
    a, b = (v if isinstance(v, Tensor) else tensor(v) for v in (a, b))
    c, kind = condition._a, _type_of(a, b)
    y = np.where(c, a._a, b._a).astype(kind)
    return Tensor._new(y, "Where", (a, b), lambda g: (_fit(g * c, a._a.shape), _fit(g * ~c, b._a.shape)))


def _larger(a, b, f, op):
    same = np.asarray(a._a == b._a)
    def back(g, x, y, out):
        mine = np.where(same, 0.5, x == out).astype(out.dtype)  # when they are equal, half for each
        return g * mine, g * (1 - mine)
    return a._two(b, f, op, back)


def maximum(a, b): return _larger(a, b, np.maximum, "Maximum")
def minimum(a, b): return _larger(a, b, np.minimum, "Minimum")


@_axis_too
def softmax(t, dim):
    if t._a.dtype.kind != "f":
        raise RuntimeError(f'"softmax_lastdim_kernel_impl" not implemented for \'{_NAMES[t.dtype.name]}\'')
    top = t._a.max(axis=dim, keepdims=True)
    p = np.exp(t._a - top)
    p = p / p.sum(axis=dim, keepdims=True)
    return Tensor._new(p, "Softmax", (t,), lambda g: (p * (g - (g * p).sum(axis=dim, keepdims=True)),))


@_axis_too
def log_softmax(t, dim):
    if t._a.dtype.kind != "f":
        raise RuntimeError(f'"log_softmax_lastdim_kernel_impl" not implemented for \'{_NAMES[t.dtype.name]}\'')
    a = t._a - t._a.max(axis=dim, keepdims=True)
    y = a - np.log(np.exp(a).sum(axis=dim, keepdims=True))
    return Tensor._new(y, "LogSoftmax", (t,), lambda g: (g - np.exp(y) * g.sum(axis=dim, keepdims=True),))


Tensor.softmax, Tensor.log_softmax = softmax, log_softmax


def equal(a, b): return a._a.shape == b._a.shape and _py["bool"]((a._a == b._a).all())
def allclose(a, b, rtol=1e-5, atol=1e-8): return _py["bool"](np.allclose(a._a, b._a, rtol, atol))
def is_tensor(x): return isinstance(x, Tensor)
def numel(t): return t.numel()


def _function(name):
    def f(t, *a, **k):
        if not isinstance(t, Tensor):
            raise TypeError(f"{name}(): argument 'input' (position 1) must be Tensor, not {type(t).__name__}")
        return getattr(t, name)(*a, **k)
    f.__name__ = f.__qualname__ = name
    return f


for _n in ("exp log sqrt sin cos tanh sigmoid relu abs square clamp clip round floor ceil sign isnan sum mean var std max min argmax argmin all any norm "
           "argsort sort topk reshape flatten permute transpose t unsqueeze squeeze matmul mm dot add sub mul div pow neg clone eq").split():
    globals()[_n] = _function(_n)


def save(obj, path):
    with open(path, "wb") as f:
        pickle.dump(_boxed(obj), f)


def _boxed(v):
    if isinstance(v, Tensor):
        return ("tensor", v._a)
    if isinstance(v, dict):
        return ("dict", [(k, _boxed(x)) for k, x in v.items()])
    if isinstance(v, (list, tuple)):
        return ("list", [_boxed(x) for x in v])
    if isinstance(v, (str, _py["int"], _py["float"], type(None))):
        return ("plain", v)
    raise TypeError("This kit's torch.save can save a state_dict, tensors, lists and numbers. Save model.state_dict(), not the model.")


def load(path, weights_only=True, map_location=None):
    def opened(v):
        kind, x = v
        return Tensor(x) if kind == "tensor" else OrderedDict((k, opened(y)) for k, y in x) if kind == "dict" else [opened(y) for y in x] if kind == "list" else x
    with open(path, "rb") as f:
        return opened(pickle.load(f))


pi, inf, nan, e = math.pi, math.inf, math.nan, math.e
cuda = types.ModuleType("torch.cuda")
cuda.is_available = lambda: False
cuda.device_count = lambda: 0


# ---------------------------------------------------------------- torch.nn.functional

_F = types.ModuleType("torch.nn.functional")


def _in(module):
    def put(f):
        setattr(module, f.__name__, f)
        f.__module__ = module.__name__
        f.__qualname__ = f.__name__
        return f
    return put


_F.relu, _F.sigmoid, _F.tanh, _F.softmax, _F.log_softmax = relu, sigmoid, tanh, softmax, log_softmax


def _must(v, name, what, place):
    if not isinstance(v, Tensor):
        raise TypeError(f"{name}(): argument '{what}' (position {place}) must be Tensor, not {type(v).__name__}")


@_in(_F)
def linear(x, weight, bias=None):
    _must(x, "linear", "input", 1)
    if x.ndim != 2 or x._a.dtype != weight._a.dtype or bias is None:
        y = x @ weight.T
        return y if bias is None else y + bias
    if x.shape[1] != weight.shape[1]:
        raise RuntimeError(f"addmm: mat1 and mat2 shapes cannot be multiplied ({x.shape[0]}x{x.shape[1]} and {weight.shape[1]}x{weight.shape[0]})")
    a, w = x._a, weight._a
    return Tensor._new(a @ w.T + bias._a, "Addmm", (x, weight, bias), lambda g: (g @ w if x.requires_grad else None, g.T @ a, g.sum(0)))


@_in(_F)
def mse_loss(guess, truth, reduction="mean"):
    _must(guess, "mse_loss", "input", 1), _must(truth, "mse_loss", "target", 2)
    y = (guess - truth) ** 2
    y = y if reduction == "none" else getattr(y, reduction)()
    y._op = y._op and "MseLossBackward0"
    return y


@_in(_F)
def l1_loss(guess, truth):
    y = (guess - truth).abs().mean()
    y._op = y._op and "MeanBackward0"
    return y


def _same(guess, truth, name):
    _must(guess, "binary_cross_entropy_" + name, "input", 1), _must(truth, "binary_cross_entropy_" + name, "target", 2)
    if guess.shape != truth.shape:
        raise ValueError(f"Target size ({truth.shape}) must be the same as input size ({guess.shape})")
    if truth._a.dtype.kind != "f":
        raise RuntimeError(f"result type Float can't be cast to the desired output type {'Long' if truth.dtype is int64 else 'Bool'}" if name == "with_logits" else f"Found dtype {'Long' if truth.dtype is int64 else 'Bool'} but expected Float")


@_in(_F)
def binary_cross_entropy_with_logits(guess, truth):
    _same(guess, truth, "with_logits")
    a, y = guess._a, truth._a
    out = np.mean(np.maximum(a, 0) - a * y + np.log1p(np.exp(-np.abs(a))), dtype=a.dtype)
    return Tensor._new(out, "BinaryCrossEntropyWithLogits", (guess,), lambda g: (g * (guess.detach().sigmoid()._a - y) / np.asarray(a.size, a.dtype),))


@_in(_F)
def binary_cross_entropy(guess, truth):
    _same(guess, truth, "plain")
    p, y = guess._a, truth._a
    if p.size and (p.min() < 0 or p.max() > 1):
        raise RuntimeError("all elements of input should be between 0 and 1")
    with np.errstate(all="ignore"):
        out = -np.mean(y * np.maximum(np.log(p), -100) + (1 - y) * np.maximum(np.log(1 - p), -100), dtype=p.dtype)
    return Tensor._new(out, "BinaryCrossEntropy", (guess,), lambda g: (g * (p - y) / np.maximum(p * (1 - p), 1e-12).astype(p.dtype) / np.asarray(p.size, p.dtype),))


@_in(_F)
def cross_entropy(scores, labels):
    _must(scores, "cross_entropy_loss", "input", 1), _must(labels, "cross_entropy_loss", "target", 2)
    if labels._a.dtype.kind == "f":
        if labels.shape != scores.shape:
            raise RuntimeError("expected target dtype to be Long or Byte, but got Float")
        y = -(log_softmax(scores, 1) * labels).sum() / len(scores)
    else:
        if labels.dtype is not int64:
            raise RuntimeError(f"expected target dtype to be Long or Byte, but got {_NAMES[labels.dtype.name]}")
        if scores.ndim == 1:
            scores, labels = scores.unsqueeze(0), labels.reshape(1)
        if labels.ndim != 1:
            raise RuntimeError("0D or 1D target tensor expected, multi-target not supported")
        n, k = scores.shape[0], scores.shape[1]
        if n != len(labels):
            raise ValueError(f"Expected input batch_size ({n}) to match target batch_size ({len(labels)}).")
        if labels._a.size and not (0 <= labels._a.min() and labels._a.max() < k):
            raise IndexError(f"Target {_py['int'](labels._a.max() if labels._a.max() >= k else labels._a.min())} is out of bounds.")
        y = -log_softmax(scores, 1)[np.arange(n), labels._a].mean()
    y._op = y._op and "NllLossBackward0"
    return y


@_in(_F)
def one_hot(labels, num_classes=-1):
    k = num_classes if num_classes > 0 else _py["int"](labels._a.max()) + 1
    return Tensor(np.eye(k, dtype="int64")[labels._a])


@_in(_F)
def dropout(x, p=0.5, training=True):
    if not training or p == 0:
        return x
    return x * Tensor((_rng[0].random(x._a.shape) >= p).astype(x._a.dtype) / np.asarray(1 - p, x._a.dtype))


def _two_numbers(v):
    return (v, v) if isinstance(v, _py["int"]) else tuple(v)


def _windows(a, size, stride):
    """All the windows of a picture: (pictures, channels, rows, columns, window rows, window columns)."""
    return np.lib.stride_tricks.sliding_window_view(a, size, axis=(2, 3))[:, :, ::stride[0], ::stride[1]]


@_in(_F)
def conv2d(x, weight, bias=None, stride=1, padding=0):
    one = x.ndim == 3
    x = x.unsqueeze(0) if one else x
    w = weight._a
    if x.ndim != 4:
        raise RuntimeError(f"Expected 3D (unbatched) or 4D (batched) input to conv2d, but got input of size: {list(x.shape)}")
    if x.shape[1] != w.shape[1]:
        raise RuntimeError(f"Given groups=1, weight of size {list(w.shape)}, expected input{list(x.shape)} to have {w.shape[1]} channels, but got {x.shape[1]} channels instead")
    if x._a.dtype != w.dtype:
        raise RuntimeError(f"Input type ({x.dtype.word}) and bias type ({weight.dtype.word}) should be the same")
    (sy, sx), (py, px), (h, k) = _two_numbers(stride), _two_numbers(padding), w.shape[2:]
    a = np.pad(x._a, ((0, 0), (0, 0), (py, py), (px, px)))
    if a.shape[2] < h or a.shape[3] < k:
        raise RuntimeError(f"Calculated padded input size per channel: ({a.shape[2]} x {a.shape[3]}). Kernel size: ({h} x {k}). Kernel size can't be greater than actual input size")
    win = _windows(a, (h, k), (sy, sx))
    n, c, H, W = win.shape[:4]
    flat = win.transpose(0, 2, 3, 1, 4, 5).reshape(n * H * W, -1)  # one row for each window
    y = (flat @ w.reshape(len(w), -1).T).reshape(n, H, W, -1).transpose(0, 3, 1, 2)
    if bias is not None:
        y = y + bias._a[None, :, None, None]

    def back(g):
        rows = g.transpose(0, 2, 3, 1).reshape(n * H * W, -1)
        gw = (rows.T @ flat).reshape(w.shape)
        gx = None
        if x.requires_grad:
            each = (rows @ w.reshape(len(w), -1)).reshape(n, H, W, c, h, k).transpose(0, 3, 4, 5, 1, 2)
            full_ = np.zeros_like(a)
            for i in range(h):
                for j in range(k):
                    full_[:, :, i:i + H * sy:sy, j:j + W * sx:sx] += each[:, :, i, j]
            gx = full_[:, :, py:a.shape[2] - py, px:a.shape[3] - px]
        return (gx, gw) if bias is None else (gx, gw, g.sum(axis=(0, 2, 3)))
    t = Tensor._new(np.ascontiguousarray(y), "Convolution", (x, weight) if bias is None else (x, weight, bias), back)
    t._op = t._op and "ConvolutionBackward0"
    return t.squeeze(0) if one else t


@_in(_F)
def max_pool2d(x, kernel_size, stride=None):
    one = x.ndim == 3
    x = x.unsqueeze(0) if one else x
    size, step = _two_numbers(kernel_size), _two_numbers(stride or kernel_size)
    win = _windows(x._a, size, step)
    n, c, H, W = win.shape[:4]
    flat = win.reshape(n, c, H, W, -1)
    best = flat.argmax(-1)

    def back(g):
        out = np.zeros_like(x._a)
        N, C, I, J = np.ogrid[:n, :c, :H, :W]
        np.add.at(out, (N, C, I * step[0] + best // size[1], J * step[1] + best % size[1]), g)
        return (out,)
    t = Tensor._new(np.take_along_axis(flat, best[..., None], -1)[..., 0], "MaxPool2D", (x,), back)
    return t.squeeze(0) if one else t


@_in(_F)
def avg_pool2d(x, kernel_size):
    h, k = _two_numbers(kernel_size)
    n, c, H, W = x.shape
    return x[:, :, :H // h * h, :W // k * k].reshape(n, c, H // h, h, W // k, k).mean((3, 5))


# ---------------------------------------------------------------- torch.nn

nn = types.ModuleType("torch.nn")
nn.functional = _F


@_in(nn)
class Parameter(Tensor):
    """A tensor that a model learns."""
    def __init__(self, data=None, requires_grad=True):
        super().__init__(data._a if data is not None and data._a.flags.writeable else np.array(data._a) if data is not None else np.zeros(0, "float32"))
        self.requires_grad_(requires_grad)

    def __repr__(self):
        return "Parameter containing:\n" + _text(self)


@_in(nn)
class Module:
    """The base of every layer and every model."""
    training = True

    def __init__(self):
        self.__dict__.update(_parameters=OrderedDict(), _modules=OrderedDict(), training=True)

    def __setattr__(self, name, value):
        if isinstance(value, (Parameter, Module)):
            if "_modules" not in self.__dict__:
                raise AttributeError(f"cannot assign {'parameters' if isinstance(value, Parameter) else 'module'} before Module.__init__() call")
            self._parameters.pop(name, None)
            self._modules.pop(name, None)
            (self._parameters if isinstance(value, Parameter) else self._modules)[name] = value
            self.__dict__.pop(name, None)
        elif value is None and name in self.__dict__.get("_parameters", ()):
            self._parameters[name] = None
        elif value is None and name in self.__dict__.get("_modules", ()):
            self._modules[name] = None
        elif name in self.__dict__.get("_modules", ()):
            raise TypeError(f"cannot assign '{type(value).__module__}.{type(value).__name__}' as child module '{name}' (torch.nn.Module or None expected)")
        elif name in self.__dict__.get("_parameters", ()):
            raise TypeError(f"cannot assign '{type(value).__module__}.{type(value).__name__}' as parameter '{name}' (torch.nn.Parameter or None expected)")
        else:
            self.__dict__[name] = value

    def __getattr__(self, name):
        for box in ("_parameters", "_modules"):
            if name in self.__dict__.get(box, ()):
                return self.__dict__[box][name]
        if "_modules" not in self.__dict__ and not name.startswith("__"):
            raise AttributeError(f"'{type(self).__name__}' object has no attribute '{name}'. Did __init__ start with super().__init__()?")
        raise AttributeError(f"'{type(self).__name__}' object has no attribute '{name}'")

    def __call__(self, *a, **k):
        if "_modules" not in self.__dict__:
            raise AttributeError(f"'{type(self).__name__}' object isn't ready. __init__ must start with super().__init__()")
        return self.forward(*a, **k)

    def forward(self, *_):
        raise NotImplementedError(f'Module [{type(self).__name__}] is missing the required "forward" function')

    def children(self): return (m for _, m in self.named_children())

    def named_children(self):
        seen = set()
        for k, m in self._modules.items():
            if m is not None and id(m) not in seen:
                seen.add(id(m))
                yield k, m

    def modules(self, _seen=None):
        """Each one once, also when a part is used in two places."""
        seen = set() if _seen is None else _seen
        if id(self) not in seen:
            seen.add(id(self))
            yield self
            for m in self._modules.values():
                if m is not None:
                    yield from m.modules(seen)

    def _all(self, prefix=""):
        for k, p in self._parameters.items():
            if p is not None:
                yield prefix + k, p
        for k, m in self._modules.items():
            if m is not None:
                yield from m._all(prefix + k + ".")

    def named_parameters(self, prefix=""):
        seen = set()
        for k, p in self._all(prefix):
            if id(p) not in seen:
                seen.add(id(p))
                yield k, p

    def parameters(self):
        for _, p in self.named_parameters():
            yield p

    def state_dict(self):
        return OrderedDict((k, p.detach()) for k, p in self._all())

    def load_state_dict(self, state, strict=True):
        mine = dict(self._all())
        missing, extra = [k for k in mine if k not in state], [k for k in state if k not in mine]
        errors = [f"Missing key(s) in state_dict: {', '.join(repr(k) for k in missing)}."] * _py["bool"](missing) + [f"Unexpected key(s) in state_dict: {', '.join(repr(k) for k in extra)}."] * _py["bool"](extra)
        errors += [f"size mismatch for {k}: copying a param with shape {state[k].shape} from checkpoint, the shape in current model is {p.shape}." for k, p in mine.items() if k in state and state[k].shape != p.shape]
        if errors:
            raise RuntimeError(f"Error(s) in loading state_dict for {type(self).__name__}:\n\t" + "\n\t".join(errors))
        with no_grad():
            for k, p in mine.items():
                p.copy_(state[k])
        return _Loaded()

    def train(self, mode=True):
        for m in self.modules():
            m.training = mode
        return self

    def eval(self): return self.train(False)

    def zero_grad(self, set_to_none=True):
        for p in self.parameters():
            p.grad = None

    def requires_grad_(self, on=True):
        for p in self.parameters():
            p.requires_grad_(on)
        return self

    def to(self, *where, **_):
        for w in where:
            if isinstance(w, dtype):
                for p in self.parameters():
                    p._a = p._a.astype(w.np)
            else:
                device(w)
        return self

    def double(self): return self.to(float64)
    def float(self): return self.to(float32)

    def apply(self, f):
        for m in self.children():
            m.apply(f)
        f(self)
        return self

    def extra_repr(self): return ""

    def __repr__(self):
        if not self.__dict__.get("_modules"):
            return f"{type(self).__name__}({self.extra_repr()})"
        inner = "".join(f"  ({k}): " + repr(m).replace("\n", "\n  ") + "\n" for k, m in self._modules.items())
        return f"{type(self).__name__}(\n{inner})"


class _Loaded:
    missing_keys = unexpected_keys = ()

    def __repr__(self):
        return "<All keys matched successfully>"


@_in(nn)
class Linear(Module):
    def __init__(self, in_features, out_features, bias=True):
        super().__init__()
        self.in_features, self.out_features = in_features, out_features
        k = 1 / math.sqrt(in_features) if in_features else 0  # PyTorch's own starting range
        self.weight = Parameter(Tensor(_rng[0].uniform(-k, k, (out_features, in_features)).astype("float32")))
        self.bias = Parameter(Tensor(_rng[0].uniform(-k, k, out_features).astype("float32"))) if bias else None

    def forward(self, x):
        if not isinstance(x, Tensor):
            raise TypeError(f"linear(): argument 'input' (position 1) must be Tensor, not {type(x).__name__}")
        if x.ndim and x._a.dtype != self.weight._a.dtype and x.shape[-1] == self.in_features:
            raise RuntimeError(f"mat1 and mat2 must have the same dtype, but got {_NAMES[x.dtype.name]} and {_NAMES[self.weight.dtype.name]}")
        return _F.linear(x, self.weight, self.bias)

    def extra_repr(self):
        return f"in_features={self.in_features}, out_features={self.out_features}, bias={self.bias is not None}"


_NAMES = dict(float32="Float", float64="Double", int64="Long", int32="Int", uint8="Byte", bool="Bool")


@_in(nn)
class Conv2d(Module):
    def __init__(self, in_channels, out_channels, kernel_size, stride=1, padding=0, bias=True):
        super().__init__()
        self.kernel_size, self.stride, self.padding = _two_numbers(kernel_size), _two_numbers(stride), _two_numbers(padding)
        self.in_channels, self.out_channels = in_channels, out_channels
        k = 1 / math.sqrt(in_channels * math.prod(self.kernel_size))
        self.weight = Parameter(Tensor(_rng[0].uniform(-k, k, (out_channels, in_channels) + self.kernel_size).astype("float32")))
        self.bias = Parameter(Tensor(_rng[0].uniform(-k, k, out_channels).astype("float32"))) if bias else None

    def forward(self, x): return _F.conv2d(x, self.weight, self.bias, self.stride, self.padding)

    def extra_repr(self):
        return f"{self.in_channels}, {self.out_channels}, kernel_size={self.kernel_size}, stride={self.stride}" + (f", padding={self.padding}" if self.padding != (0, 0) else "") + ("" if self.bias is not None else ", bias=False")


@_in(nn)
class MaxPool2d(Module):
    def __init__(self, kernel_size, stride=None):
        super().__init__()
        self.kernel_size, self.stride = kernel_size, stride or kernel_size

    def forward(self, x): return _F.max_pool2d(x, self.kernel_size, self.stride)
    def extra_repr(self): return f"kernel_size={self.kernel_size}, stride={self.stride}, padding=0, dilation=1, ceil_mode=False"


def _simple(name, f, repr_=""):
    c = type(name, (Module,), dict(forward=lambda self, x: f(x), extra_repr=lambda self: repr_))
    c.__module__ = "torch.nn"
    setattr(nn, name, c)


_simple("ReLU", lambda x: x.relu())
_simple("Sigmoid", lambda x: x.sigmoid())
_simple("Tanh", lambda x: x.tanh())
_simple("Identity", lambda x: x)
_relu_init = nn.ReLU.__init__
nn.ReLU.__init__ = lambda self, inplace=False: _relu_init(self)


@_in(nn)
class Flatten(Module):
    def __init__(self, start_dim=1, end_dim=-1):
        super().__init__()
        self.start_dim, self.end_dim = start_dim, end_dim

    def forward(self, x): return x.flatten(self.start_dim, self.end_dim)
    def extra_repr(self): return f"start_dim={self.start_dim}, end_dim={self.end_dim}"


@_in(nn)
class Softmax(Module):
    def __init__(self, dim=None):
        super().__init__()
        self.dim = dim

    def forward(self, x): return softmax(x, self.dim if self.dim is not None else (0 if x.ndim in (0, 1, 3) else 1))
    def extra_repr(self): return f"dim={self.dim}"


@_in(nn)
class Dropout(Module):
    def __init__(self, p=0.5, inplace=False):
        super().__init__()
        if not 0 <= p <= 1:
            raise ValueError(f"dropout probability has to be between 0 and 1, but got {p}")
        self.p = p

    def forward(self, x): return _F.dropout(x, self.p, self.training)
    def extra_repr(self): return f"p={self.p}, inplace=False"


@_in(nn)
class Sequential(Module):
    def __init__(self, *layers):
        super().__init__()
        items = layers[0].items() if len(layers) == 1 and isinstance(layers[0], dict) else ((str(i), m) for i, m in enumerate(layers))
        for name, m in items:
            if not isinstance(m, Module):
                raise TypeError(f"{getattr(m, '__module__', '') or type(m).__module__}.{getattr(m, '__name__', type(m).__name__)} is not a Module subclass" + (". Did you forget the brackets ()?" if isinstance(m, type) else ""))
            self._modules[name] = m

    def forward(self, x):
        for m in self._modules.values():
            x = m(x)
        return x

    def __len__(self): return len(self._modules)
    def __iter__(self): return iter(self._modules.values())

    def __getitem__(self, i):
        layers = list(self._modules.values())
        return Sequential(*layers[i]) if isinstance(i, slice) else layers[i]


@_in(nn)
class ModuleList(Module):
    def __init__(self, layers=()):
        super().__init__()
        for m in layers:
            self.append(m)

    def append(self, m):
        self._modules[str(len(self._modules))] = m
        return self

    __len__, __iter__ = Sequential.__len__, Sequential.__iter__
    def __getitem__(self, i): return list(self._modules.values())[i]


for _n, _f in dict(MSELoss=_F.mse_loss, L1Loss=_F.l1_loss, CrossEntropyLoss=_F.cross_entropy, BCELoss=_F.binary_cross_entropy, BCEWithLogitsLoss=_F.binary_cross_entropy_with_logits).items():
    _c = type(_n, (Module,), dict(forward=lambda self, guess, truth, f=_f: f(guess, truth)))
    _c.__module__ = "torch.nn"
    setattr(nn, _n, _c)


# ---------------------------------------------------------------- torch.optim

optim = types.ModuleType("torch.optim")


@_in(optim)
class Optimizer:
    def __init__(self, params, **settings):
        if isinstance(params, Tensor):
            raise TypeError("params argument given to the optimizer should be an iterable of Tensors or dicts, but got torch.FloatTensor")
        params = [params] if isinstance(params, nn.Module) else list(params)
        for name, v in (("learning rate", settings["lr"]), ("weight_decay value", settings["weight_decay"]), ("momentum value", settings.get("momentum", 0))):
            if v < 0:
                raise ValueError(f"Invalid {name}: {v}")
        if not params:
            raise ValueError("optimizer got an empty parameter list")
        for p in params:
            if not isinstance(p, Tensor):
                raise TypeError(f"optimizer can only optimize Tensors, but one of the params is {type(p).__name__}")
            if p._back is not None:
                raise ValueError("can't optimize a non-leaf Tensor")
        self.param_groups = [dict(params=params, **settings)]
        self.state = [{} for _ in params]

    def zero_grad(self, set_to_none=True):
        for p in self.param_groups[0]["params"]:
            p.grad = None

    def step(self):
        o = self.param_groups[0]
        for p, s in zip(o["params"], self.state):
            if p.grad is not None:
                g = p.grad._a + o["weight_decay"] * p._a if o["weight_decay"] else p.grad._a
                p._a[...] = p._a - self._move(g, s, o)  # in place, so that everything that shares these numbers sees it
                p._v[0] += 1


@_in(optim)
class SGD(Optimizer):
    """Take a step down the slope."""
    def __init__(self, params, lr=0.001, momentum=0, weight_decay=0):
        super().__init__(params, lr=lr, momentum=momentum, weight_decay=weight_decay)

    def _move(self, g, s, o):
        if o["momentum"]:
            s["push"] = g = o["momentum"] * s["push"] + g if "push" in s else g.copy()
        return o["lr"] * g


@_in(optim)
class Adam(Optimizer):
    """Steps with their own size for each weight."""
    def __init__(self, params, lr=0.001, betas=(0.9, 0.999), eps=1e-8, weight_decay=0):
        super().__init__(params, lr=lr, betas=betas, eps=eps, weight_decay=weight_decay)

    def _move(self, g, s, o):
        a, b = o["betas"]
        s["n"] = n = s.get("n", 0) + 1
        s["m"] = a * s.get("m", 0) + (1 - a) * g
        s["v"] = b * s.get("v", 0) + (1 - b) * g * g
        return o["lr"] / (1 - a ** n) * s["m"] / (np.sqrt(s["v"]) / math.sqrt(1 - b ** n) + o["eps"])


# ---------------------------------------------------------------- torch.utils.data

utils, data = types.ModuleType("torch.utils"), types.ModuleType("torch.utils.data")
utils.data = data


@_in(data)
class Dataset:
    def __getitem__(self, i):
        raise NotImplementedError("Subclasses of Dataset should implement __getitem__.")


@_in(data)
class TensorDataset(Dataset):
    def __init__(self, *tensors):
        for t in tensors:
            if not isinstance(t, Tensor):
                raise TypeError(f"TensorDataset(): argument 'tensors' (position 1) must be Tensor, not {type(t).__name__}")
        if _py["any"](len(t) != len(tensors[0]) for t in tensors):
            raise AssertionError("Size mismatch between tensors")
        self.tensors = tensors

    def __getitem__(self, i): return tuple(t[i] for t in self.tensors)
    def __len__(self): return len(self.tensors[0])


@_in(data)
class Subset(Dataset):
    def __init__(self, dataset, indices):
        self.dataset, self.indices = dataset, list(indices)

    def __getitem__(self, i): return self.dataset[self.indices[i]]
    def __len__(self): return len(self.indices)


@_in(data)
def random_split(dataset, lengths):
    n = len(dataset)
    if _py["all"](isinstance(v, _py["float"]) for v in lengths):
        lengths = [math.floor(n * v) for v in lengths]
        for i in range(n - _py["sum"](lengths)):
            lengths[i % len(lengths)] += 1
    if _py["sum"](lengths) != n:
        raise ValueError("Sum of input lengths does not equal the length of the input dataset!")
    order, out = _rng[0].permutation(n).tolist(), []
    for v in lengths:
        out.append(Subset(dataset, order[:v]))
        order = order[v:]
    return out


def _batch(items):
    first = items[0]
    if isinstance(first, Tensor):
        return stack(items)
    if isinstance(first, (tuple, list)):
        return [_batch([x[i] for x in items]) for i in range(len(first))]
    if isinstance(first, dict):
        return {k: _batch([x[k] for x in items]) for k in first}
    return tensor(np.array(items)) if isinstance(first, (_py["int"], _py["float"], np.number)) else from_numpy(np.stack(items)) if isinstance(first, np.ndarray) else items


@_in(data)
class DataLoader:
    def __init__(self, dataset, batch_size=1, shuffle=False, drop_last=False, num_workers=0):
        if not isinstance(batch_size, _py["int"]) or batch_size <= 0:
            raise ValueError(f"batch_size should be a positive integer value, but got batch_size={batch_size}")
        self.dataset, self.batch_size, self.shuffle, self.drop_last = dataset, batch_size, shuffle, drop_last

    def __len__(self):
        n = len(self.dataset)
        return n // self.batch_size if self.drop_last else math.ceil(n / self.batch_size)

    def __iter__(self):
        n = len(self.dataset)
        order = _rng[0].permutation(n) if self.shuffle else np.arange(n)
        base = self.dataset
        while isinstance(base, Subset):  # straight to the tensors, much faster than one by one
            order, base = np.asarray(base.indices)[order], base.dataset
        for i in range(len(self)):
            some = order[i * self.batch_size:(i + 1) * self.batch_size]
            if type(base) is TensorDataset:
                yield [Tensor(t._a[some]) for t in base.tensors]
            else:
                yield _batch([base[j] for j in some.tolist()])


# ---------------------------------------------------------------- what's missing

def _missing(place, module):
    def f(name):
        if name.startswith("__"):
            raise AttributeError(name)
        raise AttributeError(f"{place}.{name} isn't in this kit's small PyTorch, which only has what the lessons need", name=name, obj=module)
    return f


__getattr__ = _missing("torch", sys.modules[__name__])
nn.__getattr__, _F.__getattr__, optim.__getattr__, data.__getattr__, cuda.__getattr__ = (_missing(m.__name__, m) for m in (nn, _F, optim, data, cuda))
for _m in (nn, _F, optim, utils, data, cuda):
    sys.modules[_m.__name__] = _m
nn.__path__ = utils.__path__ = []
