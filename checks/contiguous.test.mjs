import test from 'node:test';
import assert from 'node:assert/strict';
import { PRIME, multiplicativeOrder, invMod, computePoleOrders } from './contiguous.mjs';

const p = PRIME;

function pickQ(minOrder) {
  for (let q = 2; q < p; q++) {
    if (multiplicativeOrder(q, p) > minOrder) return q;
  }
  throw new Error('no suitable q');
}

const Q = pickQ(20);

function prediction(n, h, r) {
  return Math.floor((n + Math.min(h, r)) / r);
}

function mod(x) {
  const r = x % p;
  return r < 0 ? r + p : r;
}

test('large-order q and hand cases', () => {
  assert.ok(multiplicativeOrder(Q, p) > 9);

  const hand = computePoleOrders({ n: 0, A: 1, B: 0, h: 2, q: Q, a: 3, b: 4 });
  assert.deepEqual(hand, [0, 1, 1]);

  const trivial = computePoleOrders({ n: 0, A: 1, B: 0, h: 0, q: Q, a: 3, b: 4 });
  assert.deepEqual(trivial, [0]);
});

test('terminating case at a = 1', () => {
  const orders = computePoleOrders({ n: 3, A: 0, B: 0, h: 1, q: Q, a: 1, b: 5 });
  assert.deepEqual(orders, [0, 0, 0, 0, 0]);
  assert.ok(prediction(3, 1, 1) > 0);
});

test('actual nontrivial cancellation of two nonzero terms', () => {
  const a = mod(2 * invMod(1 + Q, p));
  const b = a;
  const f1Num = mod((1 - a) * (1 - b));
  const h1Num = mod((1 - Q * a) * (1 - Q * b));
  assert.notEqual(f1Num, 0);
  assert.notEqual(h1Num, 0);
  assert.equal(f1Num, h1Num);

  const orders = computePoleOrders({ n: 1, A: 1, B: 1, h: 0, q: Q, a, b });
  assert.deepEqual(orders, [0, 0]);
  assert.ok(prediction(1, 0, 1) > 0);
});

test('pole upper bound and sharp maximum over deterministic grid', () => {
  const shifts = [
    [1, 0, 1],
    [1, 1, 1],
    [0, 0, 2],
    [2, 1, 0],
    [2, 0, 3],
  ];
  const grid = Array.from({ length: 16 }, (_, i) => i);
  grid.push(Q, (Q * Q) % p, (Q * Q * Q) % p, (Q + 1) % p, (Q + 2) % p);

  for (const [A, B, h] of shifts) {
    for (let n = 0; n <= 6; n++) {
      const maxD = n + h;
      const maxSeen = new Array(maxD + 1).fill(0);

      for (const a of grid) {
        for (const b of grid) {
          const orders = computePoleOrders({ n, A, B, h, q: Q, a, b });
          for (let r = 1; r <= maxD; r++) {
            const bound = prediction(n, h, r);
            assert.ok(
              orders[r] <= bound,
              `upper bound failed A=${A} B=${B} h=${h} n=${n} r=${r} a=${a} b=${b}: ${orders[r]} > ${bound}`
            );
            if (orders[r] > maxSeen[r]) maxSeen[r] = orders[r];
          }
        }
      }

      for (let r = 1; r <= maxD; r++) {
        assert.equal(
          maxSeen[r],
          prediction(n, h, r),
          `sharp maximum failed A=${A} B=${B} h=${h} n=${n} r=${r}`
        );
      }
    }
  }
});
