import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('stage shape matches the guided format', () => {
  const ids = guide.stages.map(stage => stage.id)
  assert.deepEqual(ids, ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const byId = Object.fromEntries(guide.stages.map(stage => [stage.id, stage]))
  assert.equal(byId.problem.scenes.length, 2)
  assert.equal(byId.requirements.scenes.length, 9)
  assert.ok(byId.intuition.scenes.length >= 3)
  assert.ok(byId.alternatives.scenes.length >= 3)
  assert.equal(byId.selection.scenes.length, 1)
  assert.equal(byId.implementation.source, 'algorithm-trace-filtered')
  assert.equal(byId.walkthrough.source, 'algorithm-trace')
})

test('scene ids are unique across the guide', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('each edge case has its own requirements scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-single-value', 'edge-equal-values', 'edge-dominant-value', 'edge-exact-half',
    'edge-repeated-halving', 'edge-fractional-halves', 'edge-size-cap', 'edge-out-of-range']) assert.ok(requirements.includes(id), id)
})

test('every non-trace scene yields a narrated beat', () => {
  const current = run([3, 5, 8])
  for (const scene of scenes) {
    if (scene.id === 'build-heap' || scene.id === 'halve-top' || scene.id === 'return-ops') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw beats from their trace phase', () => {
  const current = run([16, 2, 2])
  const build = getLearningSteps({ scene: { id: 'build-heap', title: 'Build' }, run: current })
  assert.ok(build.length >= 1 && build.every(beat => beat.step.phase === 'start'))
  const halve = getLearningSteps({ scene: { id: 'halve-top', title: 'Halve' }, run: current })
  assert.equal(halve.length, current.result)
  assert.ok(halve.every(beat => beat.step.phase === 'halve'))
  const ret = getLearningSteps({ scene: { id: 'return-ops', title: 'Return' }, run: current })
  assert.equal(ret.length, 1)
  assert.equal(ret[0].step.phase, 'done')
})

test('authored edge examples produce the counts the trace reports', () => {
  assert.equal(buildTrace({ nums: edgeExamples.single }).result, 1)
  assert.equal(buildTrace({ nums: edgeExamples.equalPair }).result, 2)
  assert.equal(buildTrace({ nums: edgeExamples.dominant }).result, 2)
  assert.equal(buildTrace({ nums: edgeExamples.exactHalf }).result, 3)
  assert.equal(buildTrace({ nums: edgeExamples.repeated }).result, 2)
  assert.equal(buildTrace({ nums: edgeExamples.spread }).result, 3)
})
