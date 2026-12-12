const ZERO = 0n;
const ONE = 1n;

function absBigInt(value) {
  return value < 0n ? -value : value;
}

function gcdBigInt(a, b) {
  a = absBigInt(a);
  b = absBigInt(b);
  while (b !== 0n) {
    const next = a % b;
    a = b;
    b = next;
  }
  return a;
}

function isIntegerString(text) {
  if (text.length === 0) return false;
  let index = 0;
  if (text[0] === '+' || text[0] === '-') {
    if (text.length === 1) return false;
    index = 1;
  }
  for (; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < 48 || code > 57) return false;
  }
  return true;
}

function toBigInt(value, label) {
  if (typeof value === 'bigint') return value;
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value)) throw new TypeError(label + ' must be a safe integer');
    return BigInt(value);
  }
  if (typeof value === 'string') {
    const text = value.trim();
    if (!isIntegerString(text)) throw new TypeError(label + ' must be an integer string');
    if (text[0] === '+') return BigInt(text.slice(1));
    return BigInt(text);
  }
  throw new TypeError(label + ' must be a BigInt, safe integer, or integer string');
}

function normalizeRational(numerator, denominator) {
  if (denominator === 0n) throw new RangeError('denominator must be nonzero');
  if (denominator < 0n) {
    numerator = -numerator;
    denominator = -denominator;
  }
  if (numerator === 0n) return { numerator: ZERO, denominator: ONE };
  const divisor = gcdBigInt(numerator, denominator);
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

export function rational(numerator, denominator = 1n) {
  return normalizeRational(toBigInt(numerator, 'numerator'), toBigInt(denominator, 'denominator'));
}

export const makeRational = rational;

function addRational(a, b) {
  return normalizeRational(
    a.numerator * b.denominator + b.numerator * a.denominator,
    a.denominator * b.denominator
  );
}

function multiplyRational(a, b) {
  return normalizeRational(a.numerator * b.numerator, a.denominator * b.denominator);
}

function divideRational(a, b) {
  if (b.numerator === 0n) throw new RangeError('division by zero rational');
  return normalizeRational(a.numerator * b.denominator, a.denominator * b.numerator);
}

function powRational(base, exponent) {
  if (!Number.isSafeInteger(exponent) || exponent < 0) {
    throw new RangeError('exponent must be a nonnegative safe integer');
  }
  let result = { numerator: ONE, denominator: ONE };
  let factor = base;
  let power = exponent;
  while (power > 0) {
    if (power % 2 === 1) result = multiplyRational(result, factor);
    factor = multiplyRational(factor, factor);
    power = Math.floor(power / 2);
  }
  return result;
}

export function compareRational(a, b) {
  const left = a.numerator * b.denominator;
  const right = b.numerator * a.denominator;
  return left < right ? -1 : left > right ? 1 : 0;
}

function asRational(value, label) {
  if (Array.isArray(value)) {
    if (value.length !== 2) {
      throw new TypeError(label + ' must be a two-element [numerator, denominator] array');
    }
    return rational(value[0], value[1]);
  }
  if (value !== null && typeof value === 'object') {
    if ('numerator' in value || 'denominator' in value) {
      return rational(value.numerator ?? ZERO, value.denominator ?? ONE);
    }
    if ('num' in value || 'den' in value) {
      return rational(value.num ?? ZERO, value.den ?? ONE);
    }
  }
  if (typeof value === 'string') {
    const text = value.trim();
    const slash = text.indexOf('/');
    if (slash >= 0) {
      if (text.indexOf('/', slash + 1) >= 0) {
        throw new TypeError(label + ' must be an integer or rational string');
      }
      return rational(text.slice(0, slash), text.slice(slash + 1));
    }
    return rational(text, ONE);
  }
  return rational(value, ONE);
}

function positiveIntegerToNumber(value, label) {
  const big = toBigInt(value, label);
  if (big <= 0n) throw new RangeError(label + ' must be positive');
  const number = Number(big);
  if (!Number.isSafeInteger(number) || BigInt(number) !== big) {
    throw new RangeError(label + ' is too large for this implementation');
  }
  return number;
}

function geometricSums(u, maximum) {
  const sums = new Array(maximum + 1);
  sums[0] = { numerator: ZERO, denominator: ONE };
  let sum = { numerator: ZERO, denominator: ONE };
  let term = { numerator: ONE, denominator: ONE };
  for (let m = 1; m <= maximum; m += 1) {
    sum = addRational(sum, term);
    sums[m] = sum;
    term = multiplyRational(term, u);
  }
  return sums;
}

export function bracket(m, p, q) {
  const count = positiveIntegerToNumber(m, 'm');
  const pRational = asRational(p, 'p');
  const qRational = asRational(q, 'q');
  let total = { numerator: ONE, denominator: ONE };
  let qPower = qRational;
  for (let index = 1; index < count; index += 1) {
    total = addRational(multiplyRational(pRational, total), qPower);
    qPower = multiplyRational(qPower, qRational);
  }
  return total;
}

export function computeDistribution(k, r, u) {
  const order = positiveIntegerToNumber(k, 'k');
  const rRational = asRational(r, 'r');
  if (rRational.numerator <= 0n) throw new RangeError('r must be positive');
  const uRational = asRational(u, 'u');
  if (uRational.numerator < 0n) throw new RangeError('u must be nonnegative');

  const n = 2 * order;
  const sums = geometricSums(uRational, n);
  const p = divideRational(sums[order], multiplyRational(rRational, sums[order + 1]));
  const q = multiplyRational(uRational, p);

  const pPowers = new Array(n);
  pPowers[0] = { numerator: ONE, denominator: ONE };
  for (let exponent = 1; exponent < n; exponent += 1) {
    pPowers[exponent] = multiplyRational(pPowers[exponent - 1], p);
  }

  const brackets = new Array(n + 1);
  for (let m = 1; m <= n; m += 1) {
    brackets[m] = multiplyRational(pPowers[m - 1], sums[m]);
  }

  const weights = new Array(n + 1);
  weights[0] = { numerator: ONE, denominator: ONE };
  for (let j = 1; j <= n; j += 1) {
    const factor = divideRational(brackets[n - j + 1], brackets[j]);
    weights[j] = multiplyRational(weights[j - 1], factor);
  }

  let total = { numerator: ZERO, denominator: ONE };
  for (let j = 0; j <= n; j += 1) total = addRational(total, weights[j]);

  const middleWeight = weights[order];
  const probability = divideRational(middleWeight, total);

  return {
    k: order,
    n,
    r: rRational,
    u: uRational,
    p,
    q,
    brackets,
    weights,
    total,
    middleWeight,
    probability,
  };
}

export function middleProbability(k, r, u) {
  return computeDistribution(k, r, u).probability;
}

export const normalizedMiddleProbability = middleProbability;
