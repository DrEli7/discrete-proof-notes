import test from 'node:test';
import assert from 'node:assert/strict';
import {
  gaussian,
  A,
  B,
  endpoints,
  endpointNames,
  matrixEntry,
  determinant3,
  polyEval,
  polyIsZero
} from './endpoints.mjs';

const p = (...coeffs) => coeffs.map((c) => BigInt(c));

function assertPoly(actual, expected, message) {
  assert.deepStrictEqual(actual, expected, message);
}

function triplesUpTo(max) {
  const out = [];
  for (let i = 0; i <= max; i += 1) {
    for (let j = i + 1; j <= max; j += 1) {
      for (let k = j + 1; k <= max; k += 1) {
        out.push([i, j, k]);
      }
    }
  }
  return out;
}

test('small Gaussian binomials', () => {
  assertPoly(gaussian(0, 0), p(1));
  assertPoly(gaussian(3, 1), p(1, 1, 1));
  assertPoly(gaussian(4, 2), p(1, 1, 2, 1, 1));
  assertPoly(gaussian(2, 3), p(0));
});

test('hand entries for A and B', () => {
  assertPoly(A(0, 0), p(1));
  assertPoly(A(1, 0), p(1));
  assertPoly(A(1, 1), p(1));
  assertPoly(A(2, 1), p(1, 1, 1));
  assertPoly(A(3, 1), p(1, 1, 2, 1, 1));
  assertPoly(A(3, 2), p(1, 1, 2, 1, 1));
  assertPoly(B(2, 1), p(1, 2, 1));
  assertPoly(B(3, 1), p(1, 2, 3, 2, 1));
  assertPoly(B(3, 2), p(1, 2, 3, 2, 1));
  assertPoly(A(2, 3), p(0));
});

test('endpoint entry mapping', () => {
  assert.equal(endpointNames.length, 4);
  assertPoly(matrixEntry('triangularA', 2, 1), p(1, 1, 1));
  assertPoly(matrixEntry('squareA', 1, 1), p(1, 1, 1));
  assertPoly(matrixEntry('triangularB', 3, 2), p(1, 2, 3, 2, 1));
  assertPoly(matrixEntry('squareB', 2, 1), p(1, 2, 3, 2, 1));
  assertPoly(endpoints.triangularA(3, 1), p(1, 1, 2, 1, 1));
  assertPoly(endpoints.squareB(1, 1), p(1, 2, 1));
});

test('hand determinant examples', () => {
  assertPoly(
    determinant3('triangularA', [1, 2, 3], [0, 1, 2]),
    p(0, 0, 0, 2, 2, 2, 1)
  );
  assertPoly(
    determinant3('triangularB', [1, 2, 3], [0, 1, 2]),
    p(0, 0, 2, 6, 6, 4, 1)
  );
});

test('all order-three minors through index 7', () => {
  const triples = triplesUpTo(7);
  for (const name of endpointNames) {
    const triangular = name.startsWith('triangular');
    for (const rows of triples) {
      for (const cols of triples) {
        const det = determinant3(name, rows, cols);
        for (const coeff of det) {
          if (coeff < 0n) {
            assert.fail(`${name} rows ${rows} cols ${cols} has a negative coefficient`);
          }
        }
        const shouldBeZero = triangular && rows.some((r, i) => r < cols[i]);
        const isZero = polyIsZero(det);
        if (isZero !== shouldBeZero) {
          assert.fail(
            `${name} rows ${rows} cols ${cols}: expected ${shouldBeZero ? 'zero' : 'nonzero'}`
          );
        }
        if (!triangular && isZero) {
          assert.fail(`${name} rows ${rows} cols ${cols}: square minor vanished`);
        }
      }
    }
  }
});

function binom(n, k) {
  if (k < 0 || k > n) return 0n;
  const kk = Math.min(k, n - k);
  let value = 1n;
  for (let i = 1; i <= kk; i += 1) {
    value = (value * BigInt(n - kk + i)) / BigInt(i);
  }
  return value;
}

test('separate exact q=1 comparisons', () => {
  const cases = [[0, 0], [1, 0], [2, 1], [3, 1], [3, 2], [5, 3]];
  for (const [n, k] of cases) {
    const denom = BigInt(k + 1);
    const aNumerator = binom(n + 1, k) * binom(n, k);
    assert.equal(aNumerator % denom, 0n);
    assert.equal(polyEval(A(n, k), 1n), aNumerator / denom);
    assert.equal(polyEval(B(n, k), 1n), binom(n, k) * binom(n, k));

    const squareNumerator = binom(n + k + 1, k) * binom(n + k, k);
    assert.equal(squareNumerator % denom, 0n);
    assert.equal(polyEval(endpoints.squareA(n, k), 1n), squareNumerator / denom);
    assert.equal(
      polyEval(endpoints.squareB(n, k), 1n),
      binom(n + k, k) * binom(n + k, k)
    );
  }

  const samples = [
    ['triangularA', [1, 2, 3], [0, 1, 2]],
    ['triangularB', [1, 2, 3], [0, 1, 2]],
    ['squareA', [1, 3, 5], [0, 2, 4]],
    ['squareB', [1, 3, 5], [0, 2, 4]]
  ];
  for (const [name, rows, cols] of samples) {
    const det = determinant3(name, rows, cols);
    const expected = det3Int(name, rows, cols);
    assert.equal(polyEval(det, 1n), expected);
  }
});

function det3Int(name, rows, cols) {
  const m = rows.map((r) => cols.map((c) => polyEval(matrixEntry(name, r, c), 1n)));
  return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
    - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
    + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
}
