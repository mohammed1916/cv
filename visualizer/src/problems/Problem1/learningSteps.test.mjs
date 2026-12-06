import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, solveExample, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = (nums, target) => ({ input: { nums, target }, ...buildTrace({ nums, target }) })

test('there are six authored edge examples with distinct ids', () => {
  assert.equal(edgeExamples.length, 6)
  assert.equal(new Set(edgeExamples.map(example => example.id)).size, 6)
})

test('the requirements stage has one rule and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(scene => scene.id.startsWith('edge-')).length, 8)
})

test('edge examples produce the answers the scenes describe', () => {
  assert.deepEqual(solveExample(edgeExamples.find(e => e.id === 'pair')), [0, 1])
  assert.deepEqual(solveExample(edgeExamples.find(e => e.id === 'equal')), [0, 2])
  assert.equal(solveExample(edgeExamples.find(e => e.id === 'reuse')), null)
  assert.deepEqual(solveExample(edgeExamples.find(e => e.id === 'zeroNegative')), [2, 3])
  assert.equal(solveExample(edgeExamples.find(e => e.id === 'noPair')), null)
  assert.deepEqual(solveExample(edgeExamples.find(e => e.id === 'late')), [1, 2])
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([3, 5, 3, 8], 6)
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([8, 1, 9, 4, 6], 10)
  const scan = getLearningSteps({ scene: { id: 'scan-element', title: 'Scan' }, run: current })
  assert.ok(scan.length >= 1)
  assert.ok(scan.every(beat => beat.step.phase === 'loop'))
  const check = getLearningSteps({ scene: { id: 'check-map', title: 'Check' }, run: current })
  assert.ok(check.every(beat => beat.step.phase === 'check'))
  const found = getLearningSteps({ scene: { id: 'pair-found', title: 'Found' }, run: current })
  assert.equal(found.length, 1)
  assert.equal(found[0].step.phase, 'found')
})

test('pair-found explains the missing pair when the input has none', () => {
  const beats = getLearningSteps({ scene: { id: 'pair-found', title: 'Found' }, run: run([2, 7, 11, 15], 30) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
