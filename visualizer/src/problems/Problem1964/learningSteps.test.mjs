import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, sceneExample, getLearningSteps, acceptsInput } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = obstacles => ({ input: { obstacles }, ...buildTrace({ obstacles }) })

test('every requirement scene has its own edge case and yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edges = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(requirements.length >= 8)
  assert.ok(edges.length >= 8)
  const current = run([3, 1, 3, 3, 2])
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge scene that uses an example states that example answer', () => {
  for (const [id, key] of Object.entries(sceneExample)) {
    const { result } = buildTrace({ obstacles: edgeExamples[key] })
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(`[${result.join(', ')}]`), id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run([5, 2, 6, 3, 7])
  const place = getLearningSteps({ scene: { id: 'place', title: 'Place' }, run: current })
  const placeFrames = current.frames.filter(frame => frame.phase === 'place')
  assert.equal(place.length, placeFrames.length)
  assert.ok(place.every((beat, k) => beat.step === placeFrames[k]))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.ok(done[0].step.phase === 'done')
  assert.ok(done[0].narration.includes('[1, 1, 2, 2, 3]'))
})

test('authored examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace({ obstacles: edgeExamples.single }).result, [1])
  assert.deepEqual(buildTrace({ obstacles: edgeExamples.equal }).result, [1, 2, 3])
  assert.deepEqual(buildTrace({ obstacles: edgeExamples.decreasing }).result, [1, 1, 1])
  assert.deepEqual(buildTrace({ obstacles: edgeExamples.increasing }).result, [1, 2, 3, 4])
  assert.deepEqual(buildTrace({ obstacles: edgeExamples.mixed }).result, [1, 1, 2, 3, 2])
  assert.deepEqual(buildTrace({ obstacles: edgeExamples.dipRise }).result, [1, 1, 2, 2, 3])
})

test('examples are at most six, and empty input is rejected', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(acceptsInput([]), false)
  assert.throws(() => parseInput('[]'))
  for (const obstacles of Object.values(edgeExamples)) assert.equal(acceptsInput(obstacles), true)
})
