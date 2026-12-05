import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, checkTree, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(requirements.length, 9)
})

test('authored examples are six distinct inputs within the stated range', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  assert.equal(new Set(values.map(v => JSON.stringify(v))).size, 6)
  for (const v of values) for (const k of ['root', 'left', 'right']) assert.ok(Number.isInteger(v[k]) && v[k] >= -100 && v[k] <= 100)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run({ root: 10, left: 4, right: 6 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(edgeExamples.near)
  const setup = getLearningSteps({ scene: { id: 'read-children', title: 'Read' }, run: current })
  assert.ok(setup.length > 0 && setup.every(beat => beat.step.phase === 'setup'))
  const compare = getLearningSteps({ scene: { id: 'compare-sum', title: 'Compare' }, run: current })
  assert.ok(compare.length > 0 && compare.every(beat => beat.step.phase === 'compare'))
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.equal(checkTree(edgeExamples.near).result, false)
  assert.equal(checkTree(edgeExamples.signedCancel).result, true)
  assert.equal(checkTree(edgeExamples.negative).result, true)
  assert.equal(checkTree(edgeExamples.zeros).result, true)
  assert.equal(checkTree(edgeExamples.bounds).result, true)
  assert.equal(checkTree(edgeExamples.oneMatch).result, false)
  for (const v of Object.values(edgeExamples)) assert.equal(buildTrace(v).result, checkTree(v).result)
})
