import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, sceneExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run([3, 1, 4, 1, 5]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields a beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run([3, 1, 4, 1, 5]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples give the expected answers', () => {
  assert.deepEqual(buildTrace({ nums: edgeExamples.single }).result, [7])
  assert.deepEqual(buildTrace({ nums: edgeExamples.pair }).result, [5, 2])
  assert.deepEqual(buildTrace({ nums: edgeExamples.duplicates }).result, [6, 6, 6, 6])
  assert.deepEqual(buildTrace({ nums: edgeExamples.ordered }).result, [1, 4, 3, 2])
  assert.deepEqual(buildTrace({ nums: edgeExamples.reversed }).result, [5, 8, 7, 6, 9])
  assert.deepEqual(buildTrace({ nums: edgeExamples.extremes }).result, [100, 1, 100, 1])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge scenes point at authored examples', () => {
  for (const key of Object.values(sceneExamples)) assert.ok(edgeExamples[key], key)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 1, 4, 1, 5, 9])
  for (const [id, phase] of [['phase-collect', 'collect'], ['phase-place', 'place'], ['phase-done', 'done']]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('sort scene falls back to text because the trace has no sort frame', () => {
  const beats = getLearningSteps({ scene: { id: 'phase-sort', title: 'Sort' }, run: run([3, 1, 4]) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
