import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, phases } from './algorithm.js'
import { edgeExamples, EDGE_EXAMPLE, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = guide.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('every requirement edge case has its own scene that yields a beat', () => {
  const edges = scenesOf('requirements')
  assert.ok(edges.length >= 8)
  for (const scene of edges) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.single) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
    const count = sentences(beats[0].narration)
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run(edgeExamples.offPath)
  const implementation = scenesOf('implementation')
  assert.deepEqual(implementation.map(scene => scene.id), phases.map(phase => phase.id))
  for (const scene of implementation) {
    const expected = current.frames.filter(frame => frame.phase === scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => {
      assert.equal(beat.step, expected[k])
      assert.ok(beat.narration.length > 0)
    })
  }
  assert.ok(getLearningSteps({ scene: { id: 'climb', title: 'Climb' }, run: current }).length >= 2)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace(edgeExamples.noOne).result, [1, 1, 1])
  assert.deepEqual(buildTrace(edgeExamples.rootOne).result, [4, 1, 1])
  assert.deepEqual(buildTrace(edgeExamples.single).result, [2])
  assert.deepEqual(buildTrace(edgeExamples.gap).result, [2, 2, 1])
  assert.deepEqual(buildTrace(edgeExamples.chain).result, [5, 4, 3, 2])
  assert.deepEqual(buildTrace(edgeExamples.offPath).result, [4, 3, 1, 2])
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const key of Object.values(EDGE_EXAMPLE)) assert.ok(edgeExamples[key], key)
})
