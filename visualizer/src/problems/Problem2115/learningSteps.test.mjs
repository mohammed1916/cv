import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sample = edgeExamples.branch
const run = { input: sample, ...buildTrace(sample) }

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  for (const id of Object.keys(edgeScenes)) assert.ok(requirements.includes(id), id)
})

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.deepEqual(buildTrace(edgeExamples.single).result, ['tea'])
  assert.deepEqual(buildTrace(edgeExamples.cycle).result, [])
  assert.deepEqual(buildTrace(edgeExamples.branch).result, ['salad'])
  assert.deepEqual(buildTrace(edgeExamples.fanout).result, ['r1', 'r2', 'r3'])
  assert.deepEqual(buildTrace(edgeExamples.chain).result, ['dough', 'loaf'])
  assert.deepEqual(buildTrace(edgeExamples.none).result, [])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phaseScenes = { 'build-map': 'map', 'process-item': 'pop', 'unlock-recipe': 'unlock', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(phaseScenes)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    if (expected.length) {
      assert.equal(beats.length, expected.length, id)
      assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
    } else {
      assert.equal(beats.length, 1, id)
      assert.equal(beats[0].step, undefined, id)
    }
  }
})

test('unlock scene falls back to text when no recipe unlocks', () => {
  const none = { input: edgeExamples.none, ...buildTrace(edgeExamples.none) }
  const beats = getLearningSteps({ scene: { id: 'unlock-recipe', title: 'Unlock' }, run: none })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
