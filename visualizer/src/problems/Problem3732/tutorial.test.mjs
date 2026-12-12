import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, code } from './algorithm.js'
import { replacementTutorial, caseOf } from './tutorial.js'

const INPUTS = [[2, 5, 7, 1], [-10, -8, 2], [-10, 5, 7], [-5, 7, 0], [-5, -3, 0], [-10, -10, -10], [0, 0, 5], [0, 0, 0], [-4, 6, 0]]

test('every 3732 frame has a real code line, a reason and an effect', () => {
  for (const nums of INPUTS) {
    const run = buildTrace({ nums })
    for (const step of run.frames) {
      const scene = replacementTutorial({ run, step })
      assert.equal(scene.code, code.find(line => line.line === step.activeLine)?.text)
      assert.ok(scene.code, `no code line for ${nums}`)
      assert.ok(scene.reason.length > 20)
      assert.ok(scene.action)
    }
  }
})

test('case labels cover zero, duplicates, positive, two negatives and negative product', () => {
  assert.equal(caseOf([0, 3, 5]), 'case-zero')
  assert.equal(caseOf([-10, -10, 100000]), 'case-duplicates')
  assert.equal(caseOf([2, 5, 7]), 'case-positive')
  assert.equal(caseOf([-10, -8, 2]), 'case-two-negatives')
  assert.equal(caseOf([-10, 5, 7]), 'case-negative-product')
})
