import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'

const solve = n => buildTrace({ n }).result

// Brute force: test every number from 1 to n for a repeated digit.
const hasRepeat = v => new Set(String(v)).size !== String(v).length
function brute(n) {
  let count = 0
  for (let v = 1; v <= n; v += 1) if (hasRepeat(v)) count += 1
  return count
}

test('1012 hand-checked values', () => {
  assert.equal(solve(11), 1)
  assert.equal(solve(20), 1)
  assert.equal(solve(100), 10)
})

test('1012 parser rejects zero', () => {
  assert.throws(() => parseInput('{"n":0}'))
})

test('1012 matches brute force for every n up to 3000', () => {
  for (let n = 1; n <= 3000; n += 1) assert.equal(solve(n), brute(n), `n=${n}`)
})

test('1012 matches brute force at a few larger values', () => {
  for (const n of [9999, 10000, 12345, 98765, 100000]) assert.equal(solve(n), brute(n), `n=${n}`)
})
