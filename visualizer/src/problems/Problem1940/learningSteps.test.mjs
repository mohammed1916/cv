import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, commonValues, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = arrays => ({ input: { arrays }, ...buildTrace({ arrays }) })

test('every edge case has its own requirement scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-no-common', 'edge-identical', 'edge-single-array']) assert.ok(requirements.includes(id), id)
  assert.ok(requirements.length >= 8)
})

test('every edge scene and authored scene yields a narrated beat', () => {
  const current = run([[2, 4, 6, 8], [4, 6, 9], [1, 4, 6, 10]])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  const current = run([[2, 4, 6, 8], [4, 6, 9], [1, 4, 6, 10]])
  for (const phase of ['count', 'pick', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], phase))
  }
})

test('authored edge examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace({ arrays: edgeExamples.noCommon }).result, [])
  assert.deepEqual(buildTrace({ arrays: edgeExamples.identical }).result, [6, 10, 11, 30])
  assert.deepEqual(buildTrace({ arrays: edgeExamples.single }).result, [4, 13])
  assert.deepEqual(commonValues(edgeExamples.identical), [6, 10, 11, 30])
})
