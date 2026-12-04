import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenesOf = id => stage(id).scenes
const run = input => ({ input, ...buildTrace(input) })

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const ids = scenesOf('requirements').map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('doubling-rule'))
  for (const id of ['edge-original-absent', 'edge-single-value', 'edge-duplicates', 'edge-gap-in-chain', 'edge-unused-values', 'edge-long-chain', 'edge-final-above-1000', 'edge-maximum-bounds']) {
    assert.ok(ids.includes(id), id)
  }
})

test('every requirement scene yields a narrated beat', () => {
  const current = run({ nums: [3, 6, 40], original: 3 })
  for (const scene of scenesOf('requirements')) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('authored edge examples give the expected answers from the trace', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace(edgeExamples.absentStart).result, 4)
  assert.equal(buildTrace(edgeExamples.singleFound).result, 2)
  assert.equal(buildTrace(edgeExamples.duplicates).result, 8)
  assert.equal(buildTrace(edgeExamples.gap).result, 12)
  assert.equal(buildTrace(edgeExamples.longChain).result, 128)
  assert.equal(buildTrace(edgeExamples.largeFinal).result, 2000)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ nums: [1, 2, 4], original: 1 })
  const build = getLearningSteps({ scene: { id: 'build-set', title: 'Build' }, run: current })
  assert.ok(build.length >= 1 && build.every(beat => beat.step.phase === 'start'))
  const doubles = getLearningSteps({ scene: { id: 'double-found', title: 'Double' }, run: current })
  assert.equal(doubles.length, 3)
  assert.ok(doubles.every(beat => beat.step.phase === 'found'))
  const stop = getLearningSteps({ scene: { id: 'stop-missing', title: 'Stop' }, run: current })
  assert.equal(stop.length, 1)
  assert.equal(stop[0].step.phase, 'missing')
  const result = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.phase, 'done')
})

test('an implementation scene without a matching frame falls back to text', () => {
  const current = run(edgeExamples.absentStart)
  const doubles = getLearningSteps({ scene: { id: 'double-found', title: 'Double' }, run: current })
  assert.equal(doubles.length, 1)
  assert.equal(doubles[0].step, undefined)
  assert.ok(doubles[0].narration.length > 0)
})
