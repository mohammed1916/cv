import test from 'node:test'
import assert from 'node:assert/strict'
import storyguide from './storyGuide.json' with { type: 'json' }
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, EDGE_SCENES, EDGE_SCENE_EXAMPLE, edgeExampleInputs } from './learningSteps.js'

const stages = storyguide.guidedTutorial.stages
const scenesOf = id => stages.find(s => s.id === id).scenes
const allScenes = stages.flatMap(s => s.scenes ?? [])
const run = buildTrace(parseInput(EDGE_EXAMPLES['growing'].input))

test('every scene yields at least one beat with narration', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration.trim().length > 0, scene.id)
  }
})

test('stage minimums and order match the brief', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist in the guide and each has an example', () => {
  const requirementIds = new Set(scenesOf('requirements').map(s => s.id))
  assert.ok(EDGE_SCENES.length >= 8)
  for (const id of EDGE_SCENES) {
    assert.ok(requirementIds.has(id), id)
    assert.ok(EDGE_EXAMPLES[EDGE_SCENE_EXAMPLE[id]], id)
  }
})

test('edge examples are distinct, at most six, and produce the stated answers', () => {
  assert.ok(edgeExampleInputs.length <= 6)
  assert.equal(new Set(edgeExampleInputs.map(e => e.input)).size, edgeExampleInputs.length)
  for (const example of Object.values(EDGE_EXAMPLES)) {
    assert.deepEqual(buildTrace(parseInput(example.input)).result, example.expected, example.label)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const phaseScenes = { 'impl-start': 'start', 'impl-join': 'join', 'impl-answer': 'answer', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseScenes)) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], id))
  }
  assert.deepEqual(scenesOf('implementation').map(s => s.id), Object.keys(phaseScenes))
})
