import test from 'node:test'
import assert from 'node:assert/strict'
import { absPairAnswer, sortByAbsAnswer, solveWith, buildTrace } from './algorithm.js'

// The brute-force reference: try every position with both bounds and every triple, as the page does.
const reference = nums => solveWith('brute-triples', nums)

function randomArray(seed, length) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
  return Array.from({ length }, () => Math.round(next() * 200 - 100))
}

test('abs-pair and sort-by-abs agree on hand-checked cases', () => {
  assert.equal(absPairAnswer([-4, 6, 0]), 2400000)
  assert.equal(absPairAnswer([-10, -8, 2]), 8000000)
  assert.equal(absPairAnswer([-1, -2, -3]), 600000)
  assert.equal(absPairAnswer([0, 0, 0]), 0)
  assert.equal(sortByAbsAnswer([-10, -8, 2]), 8000000)
  assert.equal(sortByAbsAnswer([1, 1, 1]), 100000)
})

test('both alternatives match the brute-force reference on random arrays', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    const length = 3 + (seed % 6)
    const nums = randomArray(seed, length)
    const expected = reference(nums)
    assert.equal(absPairAnswer(nums), expected, `abs-pair on ${JSON.stringify(nums)}`)
    assert.equal(sortByAbsAnswer(nums), expected, `sort-by-abs on ${JSON.stringify(nums)}`)
  }
})

test('the alternatives route through solveWith and the trace agrees', () => {
  const nums = [-85, 2, 81, 34, -93, -59, -56, -17]
  assert.equal(solveWith('abs-pair', nums), buildTrace({ nums }).result)
  assert.equal(solveWith('sort-by-abs', nums), buildTrace({ nums }).result)
})
