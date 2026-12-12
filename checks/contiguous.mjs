// Exact pole-order checks for contiguous basic hypergeometric coefficients.
// Finite field arithmetic over F_p, p prime (default 1009).

export const PRIME = 1009;

export function mod(x, p = PRIME) {
  const r = x % p;
  return r < 0 ? r + p : r;
}

export function powMod(base, exp, p = PRIME) {
  base = mod(base, p);
  let e = exp;
  let out = 1 % p;
  while (e > 0) {
    if (e & 1) out = mod(out * base, p);
    base = mod(base * base, p);
    e = Math.floor(e / 2);
  }
  return out;
}

export function invMod(a, p = PRIME) {
  a = mod(a, p);
  if (a === 0) throw new Error('cannot invert zero');
  return powMod(a, p - 2, p);
}

export function multiplicativeOrder(q, p = PRIME) {
  q = mod(q, p);
  if (q === 0) throw new Error('q must be nonzero');
  let x = 1;
  for (let d = 1; d <= p - 1; d++) {
    x = mod(x * q, p);
    if (x === 1) return d;
  }
  throw new Error('q has no finite multiplicative order');
}

function trim(a) {
  while (a.length > 1 && a[a.length - 1] === 0) a.pop();
  return a;
}

function polyAdd(a, b, p) {
  const n = Math.max(a.length, b.length);
  const out = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    out[i] = mod((a[i] || 0) + (b[i] || 0), p);
  }
  return trim(out);
}

function polySub(a, b, p) {
  const n = Math.max(a.length, b.length);
  const out = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    out[i] = mod((a[i] || 0) - (b[i] || 0), p);
  }
  return trim(out);
}

function polyMul(a, b, p) {
  if ((a.length === 1 && a[0] === 0) || (b.length === 1 && b[0] === 0)) return [0];
  const out = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      out[i + j] = mod(out[i + j] + a[i] * b[j], p);
    }
  }
  return trim(out);
}

function polyDivLinear(a, c0, p) {
  a = trim(a.slice());
  if (a.length === 1) return { quotient: [0], remainder: a[0] };
  const m = a.length - 1;
  const q = new Array(m).fill(0);
  let carry = a[m];
  q[m - 1] = carry;
  for (let i = m - 1; i >= 1; i--) {
    q[i - 1] = mod(a[i] + c0 * carry, p);
    carry = q[i - 1];
  }
  const remainder = mod(a[0] + c0 * carry, p);
  return { quotient: trim(q), remainder };
}

function polyValuation(poly, c0, p) {
  let a = trim(poly.slice());
  if (a.length === 1 && a[0] === 0) return Infinity;
  let val = 0;
  for (;;) {
    const d = polyDivLinear(a, c0, p);
    if (d.remainder !== 0) return val;
    val++;
    a = trim(d.quotient);
    if (a.length === 1 && a[0] === 0) return Infinity;
  }
}

function ratZero() {
  return { num: [0], den: [1] };
}

function ratIsZero(r) {
  return r.num.length === 1 && r.num[0] === 0;
}

function ratNeg(r, p) {
  if (ratIsZero(r)) return ratZero();
  return { num: r.num.map(v => mod(-v, p)), den: r.den.slice() };
}

function ratAdd(x, y, p) {
  if (ratIsZero(x)) return y;
  if (ratIsZero(y)) return x;
  return {
    num: polyAdd(polyMul(x.num, y.den, p), polyMul(y.num, x.den, p), p),
    den: polyMul(x.den, y.den, p),
  };
}

function ratSub(x, y, p) {
  if (ratIsZero(x)) return ratNeg(y, p);
  if (ratIsZero(y)) return x;
  return {
    num: polySub(polyMul(x.num, y.den, p), polyMul(y.num, x.den, p), p),
    den: polyMul(x.den, y.den, p),
  };
}

function ratMul(x, y, p) {
  if (ratIsZero(x) || ratIsZero(y)) return ratZero();
  return {
    num: polyMul(x.num, y.num, p),
    den: polyMul(x.den, y.den, p),
  };
}

function scalarQpoch(x, q, d, p) {
  let out = 1;
  let qpow = 1;
  x = mod(x, p);
  q = mod(q, p);
  for (let i = 0; i < d; i++) {
    out = mod(out * (1 - mod(x * qpow, p)), p);
    qpow = mod(qpow * q, p);
  }
  return out;
}

function cQpochUpTo(maxD, q, p) {
  const out = new Array(maxD + 1);
  out[0] = [1];
  let qpow = 1;
  for (let d = 1; d <= maxD; d++) {
    out[d] = polyMul(out[d - 1], [1, mod(-qpow, p)], p);
    qpow = mod(qpow * q, p);
  }
  return out;
}

// Returns orders[r] for 1 <= r <= n+h, where orders[r] is the exact pole
// order at c = q^(1-r).  orders[0] is a placeholder.
export function computePoleOrders({ n, A, B, h, q, a, b, p = PRIME }) {
  if (!Number.isInteger(n) || n < 0) throw new Error('n must be a nonnegative integer');
  if (!Number.isInteger(A) || A < 0) throw new Error('A must be a nonnegative integer');
  if (!Number.isInteger(B) || B < 0) throw new Error('B must be a nonnegative integer');
  if (!Number.isInteger(h) || h < 0) throw new Error('h must be a nonnegative integer');
  q = mod(q, p);
  if (q === 0) throw new Error('q must be nonzero');
  a = mod(a, p);
  b = mod(b, p);

  const maxD = n + h;
  const cDen = cQpochUpTo(maxD, q, p);
  const qq = new Array(n + 1);
  qq[0] = 1;
  let qPow = q;
  for (let d = 1; d <= n; d++) {
    qq[d] = mod(qq[d - 1] * (1 - qPow), p);
    qPow = mod(qPow * q, p);
  }

  const aShift = mod(a * powMod(q, A, p), p);
  const bShift = mod(b * powMod(q, B, p), p);

  const f = new Array(n + 1);
  const hh = new Array(n + 1);
  for (let d = 0; d <= n; d++) {
    if (qq[d] === 0) throw new Error('q has too small multiplicative order');
    const qqInv = invMod(qq[d], p);
    const fCoeff = mod(mod(scalarQpoch(a, q, d, p) * scalarQpoch(b, q, d, p), p) * qqInv, p);
    const hCoeff = mod(mod(scalarQpoch(aShift, q, d, p) * scalarQpoch(bShift, q, d, p), p) * qqInv, p);
    f[d] = fCoeff === 0 ? ratZero() : { num: [fCoeff], den: cDen[d].slice() };
    hh[d] = hCoeff === 0 ? ratZero() : { num: [hCoeff], den: cDen[d + h].slice() };
  }

  const g = new Array(n + 1);
  g[0] = hh[0];
  for (let m = 1; m <= n; m++) {
    let s = hh[m];
    for (let k = 1; k <= m; k++) {
      s = ratSub(s, ratMul(f[k], g[m - k], p), p);
    }
    g[m] = s;
  }

  const target = g[n];
  const orders = new Array(maxD + 1).fill(0);
  if (maxD === 0) return orders;
  const qInv = invMod(q, p);
  for (let r = 1; r <= maxD; r++) {
    const c0 = powMod(qInv, r - 1, p);
    const vd = polyValuation(target.den, c0, p);
    const vn = polyValuation(target.num, c0, p);
    const pole = vn === Infinity ? 0 : Math.max(0, vd - vn);
    orders[r] = pole;
  }
  return orders;
}
