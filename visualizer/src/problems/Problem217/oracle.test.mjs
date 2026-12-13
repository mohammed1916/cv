import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace } from './algorithm.js'
import { template } from './templates.js'
import { differentialCheck, checkTemplateShape } from '../spec/differential.mjs'

// Oracle: brute force over all pairs. Solver: the hash-set trace.
const oracle = nums => {
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++) if (nums[i] === nums[j]) return true
  return false
}
const solve = nums => buildTrace(nums).result

// Small values make duplicates likely; the generator also covers distinct and extreme values.
const gen = random => {
  const n = 1 + Math.floor(random() * 12)
  const span = random() < 0.5 ? 4 : 1000000000
  return Array.from({ length: n }, () => Math.round((random() * 2 - 1) * span))
}

test('solver agrees with the brute-force oracle on random inputs', () => {
  assert.deepEqual(differentialCheck({ solve, oracle, gen, runs: 400, seed: 217 }), [])
})

test('final trace frame carries the same answer as the solver', () => {
  const run = buildTrace([1, 2, 1])
  assert.equal(run.frames.at(-1).result, run.result)
})

test('template has the required shape', () => {
  assert.deepEqual(checkTemplateShape(template), [])
})
