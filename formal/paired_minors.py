"""Exact finite cone certificate used in Note IX. Python 3, no dependencies.

Basis discovery uses the normalized Kazhdan--Lusztig recursion. The verifier
below takes only integer vectors and checks the cone directly at v = 1.
All permutations use one-based letters. Positions in Python are zero-based.
"""

from collections import Counter
from itertools import permutations


def length(w):
    return sum(x > y for i, x in enumerate(w) for y in w[i + 1:])


def swap(w, i):
    return w[:i] + (w[i + 1], w[i]) + w[i + 2:]


def discover(words):
    # H_w (H_i + v) = H_(w s_i) + (v or v^-1) H_w.
    # A dictionary key is (permutation, exponent of v).
    hecke = {}
    for w in words:
        if length(w) == 0:
            hecke[w] = Counter({(w, 0): 1})
            continue
        i = next(j for j in range(len(w)-1) if w[j] > w[j+1])
        old = hecke[swap(w, i)]
        new = Counter()
        for (y, deg), coeff in old.items():
            desc = y[i] > y[i+1]
            new[swap(y, i), deg] += coeff
            new[y, deg + (-1 if desc else 1)] += coeff
            if desc and deg == 1:
                for key, a in hecke[y].items():
                    new[key] -= coeff * a
        hecke[w] = {key: a for key, a in new.items() if a}
    for w in words:
        vector = Counter()
        for (y, deg), a in hecke[w].items():
            vector[y] += a
        yield w, vector


def functional(w):
    """Coefficient of the permutation w in the paired-minor determinant."""
    blocks = []
    sign = 1
    for i in range(0, len(w), 2):
        a, b = w[i:i+2]
        if (a-1)//2 != (b-1)//2:
            return 0
        blocks.append((a-1)//2)
        if a > b:
            sign = -sign
    return sign * (-1)**length(blocks)


def check(r):
    if not __debug__:
        raise RuntimeError("Run with assertions enabled")
    n = 2*r
    words = sorted(permutations(range(1, n+1)), key=length)
    basis = dict(discover(words))
    identity = words[0]
    assert basis[identity] == {identity: 1}
    for w in words:
        vector = basis[w]
        assert vector[w] == 1
        assert all(y == w or length(y) < length(w) for y in vector)
    support = []
    actions = 0
    for w in words:
        value = sum(a * functional(y) for y, a in basis[w].items())
        assert value >= 0, (w, value)
        if value:
            support.append((''.join(map(str, w)), value))
        for i in range(n-1):
            # Compute b_w (1 + s_i) in the ordinary group algebra.
            rem = Counter(basis[w])
            for y, a in basis[w].items():
                rem[swap(y, i)] += a
            # Signed integer subtraction, never Counter.__sub__ (which clips).
            for u in reversed(words):
                a = rem[u]
                assert a >= 0, (w, i, u, a)
                if a:
                    for y, b in basis[u].items():
                        rem[y] -= a*b
            assert not any(rem.values())
            actions += 1
    print(f"r={r}: {len(words)} basis vectors, {actions} actions")
    print("nonzero functional values:", sorted(support))


if __name__ == "__main__":
    for r in (1, 2, 3):
        check(r)
