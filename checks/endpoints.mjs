const ZERO = [0n];

function normalize(p) {
  let i = p.length - 1;
  while (i > 0 && p[i] === 0n) i -= 1;
  if (i === 0 && p[0] === 0n) return [0n];
  return p.slice(0, i + 1);
}

export function polyIsZero(p) {
  for (const c of p) if (c !== 0n) return false;
  return true;
}

export function polyAdd(a, b) {
  const n = Math.max(a.length, b.length);
  const out = new Array(n).fill(0n);
  for (let i = 0; i < n; i += 1) {
    out[i] = (a[i] || 0n) + (b[i] || 0n);
  }
  return normalize(out);
}

export function polySub(a, b) {
  const n = Math.max(a.length, b.length);
  const out = new Array(n).fill(0n);
  for (let i = 0; i < n; i += 1) {
    out[i] = (a[i] || 0n) - (b[i] || 0n);
  }
  return normalize(out);
}

export function polyMul(a, b) {
  if (polyIsZero(a) || polyIsZero(b)) return [0n];
  const out = new Array(a.length + b.length - 1).fill(0n);
  for (let i = 0; i < a.length; i += 1) {
    for (let j = 0; j < b.length; j += 1) {
      out[i + j] += a[i] * b[j];
    }
  }
  return normalize(out);
}

export function polyShift(p, shift) {
  if (!Number.isInteger(shift) || shift < 0) {
    throw new Error('shift must be a nonnegative integer');
  }
  if (shift === 0) return p.slice();
  if (polyIsZero(p)) return [0n];
  return new Array(shift).fill(0n).concat(p);
}

export function polyDivExact(num, den) {
  const a = normalize(num.slice());
  const b = normalize(den.slice());
  if (polyIsZero(b)) throw new Error('division by zero polynomial');
  if (polyIsZero(a)) return [0n];
  if (a.length < b.length) throw new Error('polynomial division is not exact');
  const q = new Array(a.length - b.length + 1).fill(0n);
  const bLead = b[b.length - 1];
  let rem = a;
  while (!polyIsZero(rem) && rem.length >= b.length) {
    const shift = rem.length - b.length;
    const lead = rem[rem.length - 1];
    if (lead % bLead !== 0n) throw new Error('coefficient division is not exact');
    const factor = lead / bLead;
    q[shift] = factor;
    for (let i = 0; i < b.length; i += 1) {
      rem[i + shift] -= factor * b[i];
    }
    rem = normalize(rem);
  }
  if (!polyIsZero(rem)) throw new Error('polynomial division is not exact');
  return normalize(q);
}

export function polyEval(p, x) {
  let value = 0n;
  for (let i = p.length - 1; i >= 0; i -= 1) {
    value = value * x + p[i];
  }
  return value;
}

function checkNonnegativePair(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0) {
    throw new Error('n and k must be nonnegative integers');
  }
}

const gaussianMemo = new Map();

export function gaussian(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k)) {
    throw new Error('n and k must be integers');
  }
  if (n < 0 || k < 0 || k > n) return [0n];
  const key = `${n},${k}`;
  if (gaussianMemo.has(key)) return gaussianMemo.get(key);
  let result;
  if (k === 0 || k === n) {
    result = [1n];
  } else {
    result = polyAdd(
      gaussian(n - 1, k - 1),
      polyShift(gaussian(n - 1, k), k)
    );
  }
  gaussianMemo.set(key, result);
  return result;
}

const aMemo = new Map();

export function A(n, k) {
  checkNonnegativePair(n, k);
  const key = `${n},${k}`;
  if (aMemo.has(key)) return aMemo.get(key);
  const numerator = polyMul(gaussian(n + 1, k), gaussian(n, k));
  const denominator = new Array(k + 1).fill(1n);
  const result = polyDivExact(numerator, denominator);
  aMemo.set(key, result);
  return result;
}

const bMemo = new Map();

export function B(n, k) {
  checkNonnegativePair(n, k);
  const key = `${n},${k}`;
  if (bMemo.has(key)) return bMemo.get(key);
  const g = gaussian(n, k);
  const result = polyMul(g, g);
  bMemo.set(key, result);
  return result;
}

export const endpoints = Object.freeze({
  triangularA: (n, k) => A(n, k),
  triangularB: (n, k) => B(n, k),
  squareA: (n, k) => A(n + k, k),
  squareB: (n, k) => B(n + k, k)
});

export const endpointNames = Object.freeze(Object.keys(endpoints));

export function matrixEntry(endpoint, n, k) {
  const fn = typeof endpoint === 'function' ? endpoint : endpoints[endpoint];
  if (!fn) throw new Error(`unknown endpoint: ${String(endpoint)}`);
  return fn(n, k);
}

function checkTriple(triple, label) {
  if (!Array.isArray(triple) || triple.length !== 3) {
    throw new Error(`${label} must be a triple`);
  }
  for (let i = 0; i < 3; i += 1) {
    if (!Number.isInteger(triple[i]) || triple[i] < 0) {
      throw new Error(`${label} entries must be nonnegative integers`);
    }
  }
  if (!(triple[0] < triple[1] && triple[1] < triple[2])) {
    throw new Error(`${label} must be strictly increasing`);
  }
}

export function determinant3(endpoint, rows, cols) {
  const fn = typeof endpoint === 'function' ? endpoint : endpoints[endpoint];
  if (!fn) throw new Error(`unknown endpoint: ${String(endpoint)}`);
  checkTriple(rows, 'rows');
  checkTriple(cols, 'columns');
  const a00 = fn(rows[0], cols[0]);
  const a01 = fn(rows[0], cols[1]);
  const a02 = fn(rows[0], cols[2]);
  const a10 = fn(rows[1], cols[0]);
  const a11 = fn(rows[1], cols[1]);
  const a12 = fn(rows[1], cols[2]);
  const a20 = fn(rows[2], cols[0]);
  const a21 = fn(rows[2], cols[1]);
  const a22 = fn(rows[2], cols[2]);
  const term0 = polyMul(a00, polySub(polyMul(a11, a22), polyMul(a12, a21)));
  const term1 = polyMul(a01, polySub(polyMul(a10, a22), polyMul(a12, a20)));
  const term2 = polyMul(a02, polySub(polyMul(a10, a21), polyMul(a11, a20)));
  return polyAdd(polySub(term0, term1), term2);
}

export const G = gaussian;
export const entry = matrixEntry;
export const det3 = determinant3;
