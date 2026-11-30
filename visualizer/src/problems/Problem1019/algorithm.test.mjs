import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, bruteForce, parseInput } from './algorithm.js'

test('1019 hand-checked examples', () => {
  assert.deepEqual(buildTrace([2, 1, 5]).result, [5, 5, 0])
  assert.deepEqual(buildTrace([2, 7, 4, 3, 5]).result, [7, 0, 5, 5, 0])
  assert.deepEqual(buildTrace([9, 7, 3]).result, [0, 0, 0])
  assert.deepEqual(buildTrace([4, 4, 4, 6]).result, [6, 6, 6, 0])
})

test('1019 the last trace frame reports the answer', () => {
  const { frames, result } = buildTrace([1, 3])
  assert.deepEqual(frames[frames.length - 1].answer, result)
})

test('1019 matches the brute force on random lists', () => {
  let seed = 1019
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  for (let t = 0; t < 400; t++) {
    const values = Array.from({ length: 1 + rnd(14) }, () => 1 + rnd(99))
    assert.deepEqual(buildTrace(values).result, bruteForce(values), JSON.stringify(values))
  }
})

test('1019 parser rejects an empty list and out-of-range values', () => {
  assert.throws(() => parseInput('[]'))
  assert.throws(() => parseInput('[0,3]'))
})
