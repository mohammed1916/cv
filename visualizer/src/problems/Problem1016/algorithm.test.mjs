import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, bruteForce, parseInput } from './algorithm.js'

const solve = (s, n) => buildTrace({ s, n }).result

test('1016 hand-checked examples', () => {
  assert.equal(solve('0110', 3), true)
  assert.equal(solve('0110111', 4), false)
  assert.equal(solve('1', 1), true)
  assert.equal(solve('1', 2), false)
})

test('1016 the first missing number stops the trace early', () => {
  const { frames } = buildTrace({ s: '0110111', n: 4 })
  assert.equal(frames[frames.length - 1].phase, 'missing')
  assert.equal(frames[frames.length - 1].current, 4)
})

test('1016 matches the brute force on random inputs', () => {
  let seed = 1016
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  for (let t = 0; t < 400; t++) {
    const len = 1 + rnd(40)
    const s = Array.from({ length: len }, () => (rnd(2) ? '1' : '0')).join('')
    const n = 1 + rnd(64)
    assert.equal(solve(s, n), bruteForce(s, n), JSON.stringify({ s, n }))
  }
})

test('1016 parser rejects non-binary text and out-of-range n', () => {
  assert.throws(() => parseInput('{"s":"012","n":2}'))
  assert.throws(() => parseInput('{"s":"01","n":0}'))
})
