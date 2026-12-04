import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('every requirement edge case has its own scene and a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 8)
  const current = run([3, 8, 3, 3])
  for (const scene of requirements) {
    assert.match(scene.id, /^edge-/, scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-walkthrough scene yields narrated beats', () => {
  const current = run([3, 8, 3, 3])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run([3, 8, 3, 3])
  const copy = getLearningSteps({ scene: { id: 'copy', title: 'Copy' }, run: current })
  assert.equal(copy.length, 2 * current.input.nums.length)
  assert.ok(copy.every(beat => beat.step.phase === 'copy'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.deepEqual(done[0].step.ans, [3, 8, 3, 3, 3, 8, 3, 3])
})

test('authored examples produce the answers their scenes describe', () => {
  assert.deepEqual(buildTrace({ nums: edgeExamples.single }).result, [7, 7])
  assert.deepEqual(buildTrace({ nums: edgeExamples.repeated }).result, [3, 8, 3, 3, 3, 8, 3, 3])
  assert.deepEqual(buildTrace({ nums: edgeExamples.equal }).result, [4, 4, 4, 4, 4, 4])
  assert.deepEqual(buildTrace({ nums: edgeExamples.extremes }).result, [-1000, 1000, -1000, 1000])
  assert.deepEqual(buildTrace({ nums: edgeExamples.zeroNegative }).result, [0, -5, 0, 0, -5, 0])
  assert.deepEqual(buildTrace({ nums: edgeExamples.longest }).result, [...edgeExamples.longest, ...edgeExamples.longest])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
