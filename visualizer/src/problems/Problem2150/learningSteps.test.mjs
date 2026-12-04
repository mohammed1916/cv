import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  const current = run([1, 1, 1, 3, 39, 40])
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene outside the walkthrough yields a narrated beat', () => {
  const current = run([1, 1, 1, 3, 39, 40])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples give the expected lonely values from buildTrace', () => {
  assert.deepEqual(buildTrace({ nums: edgeExamples.single }).result, [5])
  assert.deepEqual(buildTrace({ nums: edgeExamples.repeats }).result, [])
  assert.deepEqual(buildTrace({ nums: edgeExamples.pair }).result, [])
  assert.deepEqual(buildTrace({ nums: edgeExamples.gap }).result, [2, 4])
  assert.deepEqual(buildTrace({ nums: edgeExamples.boundary }).result, [0, 2, 40])
  assert.deepEqual(buildTrace({ nums: edgeExamples.mixed }).result, [3])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([1, 1, 1, 3, 39, 40])
  const count = getLearningSteps({ scene: { id: 'count-values', title: 'Count' }, run: current })
  assert.ok(count.length > 0 && count.every(beat => beat.step.phase === 'count'))
  const check = getLearningSteps({ scene: { id: 'check-neighbours', title: 'Check' }, run: current })
  assert.ok(check.every(beat => beat.step.phase === 'check' || beat.step.phase === 'lonely'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scene without matching frames falls back to text', () => {
  const beats = getLearningSteps({ scene: { id: 'record-lonely', title: 'Record' }, run: run([4, 4]) })
  assert.equal(beats.length, 1)
  assert.ok(beats[0].narration)
  assert.equal(beats[0].step, undefined)
})
