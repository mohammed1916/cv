import test from 'node:test'
import assert from 'node:assert/strict'
import { solveWith, alternatives } from './algorithm.js'
import { edgeCases } from './edgeCases.js'
import { differentialCheck } from '../spec/differential.mjs'

// Oracle for every alternative: the brute-force search (both bounds at each position, every triple).
const oracle = nums => solveWith('brute-triples', nums)
const gen = random => Array.from({ length: 3 + Math.floor(random() * 6) }, () => Math.round(random() * 200 - 100))

test('every alternative agrees with the brute-force oracle on random arrays', () => {
  for (const { id } of alternatives) {
    const mismatches = differentialCheck({ solve: nums => solveWith(id, nums), oracle, gen, runs: 300, seed: 3732 })
    assert.deepEqual(mismatches, [], `alternative ${id}`)
  }
})

test('every edge-case input gives the oracle answer through the main solver', () => {
  for (const item of [...(edgeCases?.requirements ?? []), ...(edgeCases?.strategy ?? [])]) {
    const nums = JSON.parse(item.inputExample)
    assert.equal(solveWith('main', nums), oracle(nums), `edge case ${item.id}`)
  }
})
