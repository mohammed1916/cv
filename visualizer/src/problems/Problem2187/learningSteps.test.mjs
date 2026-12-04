import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, tripsBy, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every requirement scene yields a narrated beat', () => {
  const current = run({ time: [1, 2, 3], totalTrips: 5 })
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge case in the requirements stage has its own scene and an authored example', () => {
  const edgeIds = guide.stages.find(stage => stage.id === 'requirements').scenes
    .map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.equal(edgeIds.length, 8)
  for (const id of edgeIds) assert.ok(edgeScenes[id], id)
})

test('authored edge examples are capped and produce the expected answers', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const expected = { single: 12, fastest: 5, equal: 4, slow: 9, spread: 18, largest: 45 }
  for (const [key, answer] of Object.entries(expected)) {
    assert.equal(buildTrace(edgeExamples[key]).result, answer, key)
  }
})

test('the slow-bus example shows the first feasible time: one less is not enough', () => {
  const { time, totalTrips } = edgeExamples.slow
  assert.equal(tripsBy(time, 8).reduce((s, v) => s + v, 0), 4)
  assert.equal(tripsBy(time, 9).reduce((s, v) => s + v, 0), 5)
})

test('every non-trace scene yields at least one narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run({ time: [2, 3], totalTrips: 4 }) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ time: [1, 2, 3], totalTrips: 5 })
  const probe = getLearningSteps({ scene: { id: 'probe-time', title: 'Probe' }, run: current })
  assert.ok(probe.length >= 1)
  assert.ok(probe.every(beat => beat.step.phase === 'probe'))
  const start = getLearningSteps({ scene: { id: 'set-range', title: 'Range' }, run: current })
  assert.equal(start.length, 1)
  assert.equal(start[0].step.phase, 'start')
  const done = getLearningSteps({ scene: { id: 'return-answer', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scenes fall back to text when a trace has no matching frame', () => {
  const single = run({ time: [1], totalTrips: 1 })
  const probe = getLearningSteps({ scene: { id: 'probe-time', title: 'Probe' }, run: single })
  assert.equal(probe.length, 1)
  assert.equal(probe[0].step, undefined)
  assert.ok(probe[0].narration)
})
