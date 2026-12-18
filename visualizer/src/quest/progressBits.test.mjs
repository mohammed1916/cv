import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bitIndex, createBits, setBit, getBit, mergeBits, countBits, toBase64, fromBase64, blockComplete } from './progressBits.js';

test('bit index is stable and bounded by SLOTS', () => {
  assert.equal(bitIndex(3, 0), 24);
  assert.equal(bitIndex('3', 7), 31);
  assert.throws(() => bitIndex(3, 8));
  assert.throws(() => bitIndex(-1, 0));
});

test('set, get and clear bits', () => {
  let b = createBits(0);
  b = setBit(b, bitIndex(1000, 2), true);
  assert.equal(getBit(b, bitIndex(1000, 2)), true);
  assert.equal(getBit(b, bitIndex(1000, 3)), false);
  b = setBit(b, bitIndex(1000, 2), false);
  assert.equal(getBit(b, bitIndex(1000, 2)), false);
});

test('base64 round-trips and keeps every bit', () => {
  let b = createBits(0);
  for (const [n, o] of [[1, 0], [4073, 7], [2, 3]]) b = setBit(b, bitIndex(n, o), true);
  const back = fromBase64(toBase64(b));
  assert.equal(countBits(back), 3);
  assert.equal(getBit(back, bitIndex(4073, 7)), true);
});

test('merge keeps ticks from both devices', () => {
  const a = setBit(createBits(0), bitIndex(5, 0), true);
  const b = setBit(createBits(0), bitIndex(900, 4), true);
  const m = mergeBits(a, b);
  assert.equal(getBit(m, bitIndex(5, 0)), true);
  assert.equal(getBit(m, bitIndex(900, 4)), true);
});

test('block completion needs every step of every problem under it', () => {
  let b = createBits(0);
  const ladders = [{ problem: 10, steps: [0, 1] }, { problem: 11, steps: [0] }];
  b = setBit(b, bitIndex(10, 0), true);
  b = setBit(b, bitIndex(10, 1), true);
  assert.equal(blockComplete(b, ladders), false);
  b = setBit(b, bitIndex(11, 0), true);
  assert.equal(blockComplete(b, ladders), true);
  assert.equal(blockComplete(b, []), false);
});
