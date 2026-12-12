import test from 'node:test';
import assert from 'node:assert/strict';
import { middleProbability, computeDistribution } from './ratios.mjs';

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

function R(numerator, denominator = 1n) {
  numerator = BigInt(numerator);
  denominator = BigInt(denominator);
  if (denominator === 0n) throw new RangeError('zero denominator');
  if (denominator < 0n) {
    numerator = -numerator;
    denominator = -denominator;
  }
  if (numerator === 0n) return { numerator: ZERO, denominator: ONE };
  const divisor = gcdBigInt(numerator, denominator);
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

function add(a, b) {
  return R(a.numerator * b.denominator + b.numerator * a.denominator, a.denominator * b.denominator);
}

function mul(a, b) {
  return R(a.numerator * b.numerator, a.denominator * b.denominator);
}

function div(a, b) {
  if (b.numerator === 0n) throw new RangeError('division by zero');
  return R(a.numerator * b.denominator, a.denominator * b.numerator);
}

function pow(base, exponent) {
  let result = R(1);
  let factor = base;
  let power = exponent;
  while (power > 0) {
    if (power % 2 === 1) result = mul(result, factor);
    factor = mul(factor, factor);
    power = Math.floor(power / 2);
  }
  return result;
}

function compare(a, b) {
  const left = a.numerator * b.denominator;
  const right = b.numerator * a.denominator;
  return left < right ? -1 : left > right ? 1 : 0;
}

function assertRationalEqual(actual, expected, message) {
  assert.equal(typeof actual, 'object', message);
  assert.equal(typeof actual.numerator, 'bigint', message);
  assert.equal(typeof actual.denominator, 'bigint', message);
  assert.equal(actual.numerator * expected.denominator, expected.numerator * actual.denominator, message);
}

function assertReduced(value, message) {
  assert.ok(value.denominator > 0n, message);
  assert.equal(gcdBigInt(absBigInt(value.numerator), value.denominator), 1n, message);
}

function geomSum(count, u) {
  let sum = R(0);
  let term = R(1);
  for (let i = 0; i < count; i += 1) {
    sum = add(sum, term);
    term = mul(term, u);
  }
  return sum;
}

function bracket(count, p, q) {
  let total = R(1);
  let qPower = q;
  for (let index = 1; index < count; index += 1) {
    total = add(mul(p, total), qPower);
    qPower = mul(qPower, q);
  }
  return total;
}

function binomial(n, j) {
  let result = 1n;
  for (let i = 1; i <= j; i += 1) result = result * BigInt(n - j + i) / BigInt(i);
  return result;
}

const R_VALUES = [R(1, 2), R(1), R(3, 2)];
const U_VALUES = [R(0), R(1, 5), R(1, 2), R(4, 5), R(1)];

test('exact adjacent ratios and normalization', () => {
  for (let k = 1; k <= 8; k += 1) {
    for (const r of R_VALUES) {
      for (const u of U_VALUES) {
        const dist = computeDistribution(k, r, u);
        assert.equal(dist.n, 2 * k);
        const pExpected = div(geomSum(k, u), mul(r, geomSum(k + 1, u)));
        assertRationalEqual(dist.p, pExpected, 'calibration p for k=' + k);
        assertRationalEqual(dist.q, mul(u, pExpected), 'calibration q for k=' + k);
        for (let j = 1; j <= dist.n; j += 1) {
          const expectedFactor = div(bracket(dist.n - j + 1, dist.p, dist.q), bracket(j, dist.p, dist.q));
          const actualFactor = div(dist.weights[j], dist.weights[j - 1]);
          assertRationalEqual(actualFactor, expectedFactor, 'C ratio at j=' + j + ', k=' + k);
        }
        assertRationalEqual(div(dist.weights[k - 1], dist.weights[k]), r, 'middle adjacent ratio for k=' + k);
        let independentTotal = R(0);
        for (let j = 0; j <= dist.n; j += 1) independentTotal = add(independentTotal, dist.weights[j]);
        assertRationalEqual(dist.total, independentTotal, 'total weight for k=' + k);
        assertRationalEqual(dist.probability, div(dist.weights[k], independentTotal), 'middle probability for k=' + k);
        let normalized = R(0);
        for (let j = 0; j <= dist.n; j += 1) normalized = add(normalized, div(dist.weights[j], independentTotal));
        assertRationalEqual(normalized, R(1), 'normalization for k=' + k);
        assertReduced(dist.probability, 'reduced probability for k=' + k);
      }
    }
  }
});

test('symmetry under exchanging p and q', () => {
  for (let k = 1; k <= 8; k += 1) {
    for (const r of R_VALUES) {
      for (const u of [R(1, 5), R(1, 2), R(4, 5)]) {
        const reciprocal = R(u.denominator, u.numerator);
        const direct = middleProbability(k, r, u);
        const swapped = middleProbability(k, r, reciprocal);
        assertRationalEqual(direct, swapped, 'middle symmetry for k=' + k);
        const left = computeDistribution(k, r, u);
        const right = computeDistribution(k, r, reciprocal);
        assertRationalEqual(right.p, left.q, 'p/q swap p for k=' + k);
        assertRationalEqual(right.q, left.p, 'p/q swap q for k=' + k);
      }
    }
  }
});

test('endpoint values match independent closed forms', () => {
  for (let k = 2; k <= 8; k += 1) {
    for (const r of R_VALUES) {
      const n = 2 * k;
      const pZero = div(R(1), r);
      let totalZero = R(0);
      const weightsZero = [];
      for (let j = 0; j <= n; j += 1) {
        const weight = pow(pZero, j * (n - j));
        weightsZero.push(weight);
        totalZero = add(totalZero, weight);
      }
      assertRationalEqual(middleProbability(k, r, R(0)), div(weightsZero[k], totalZero), 'u=0 endpoint for k=' + k);

      const pOne = div(R(k), mul(r, R(k + 1)));
      let totalOne = R(0);
      const weightsOne = [];
      for (let j = 0; j <= n; j += 1) {
        const weight = mul(R(binomial(n, j)), pow(pOne, j * (n - j)));
        weightsOne.push(weight);
        totalOne = add(totalOne, weight);
      }
      assertRationalEqual(middleProbability(k, r, R(1)), div(weightsOne[k], totalOne), 'u=1 endpoint for k=' + k);
    }
  }
});

test('small hand-checked values', () => {
  assertRationalEqual(middleProbability(1, R(1), R(0)), R(1, 3), 'k=1,r=1,u=0');
  assertRationalEqual(middleProbability(2, R(1), R(0)), R(1, 5), 'k=2,r=1,u=0');
  assertRationalEqual(middleProbability(2, R(1), R(1)), R(16, 75), 'k=2,r=1,u=1');
});

test('middle mass is strictly increasing over the calibrated branch', () => {
  for (let k = 2; k <= 8; k += 1) {
    for (const r of R_VALUES) {
      let previous = null;
      for (const u of U_VALUES) {
        const current = middleProbability(k, r, u);
        if (previous !== null) assert.equal(compare(previous, current), -1, 'strict increase for k=' + k);
        previous = current;
      }
    }
  }
});

test('middle mass is constant for k=1', () => {
  for (const r of R_VALUES) {
    const expected = div(R(1), add(mul(R(2), r), R(1)));
    for (const u of U_VALUES) {
      assertRationalEqual(middleProbability(1, r, u), expected, 'k=1 constancy');
    }
  }
});
