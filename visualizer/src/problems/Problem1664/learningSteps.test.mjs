import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, phases } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, EXAMPLE_LIST, PHASE_OF_SCENE } from './learningSteps.js'
import storyGuide from './storyGuide.json' with { type: 'json' }

const run = buildTrace(EDGE_EXAMPLES.oneFair.input)
const scenes = storyGuide.guidedTutorial.stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => (text.match(/[.!?](\s|$)/g) ?? []).length

test('every guided scene yields at least one beat of 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id}: ${n} sentences`)
    }
  }
})

test('the guide has the required stage order and scene counts', () => {
  const stages = storyGuide.guidedTutorial.stages
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => stages.find(s => s.id === id).scenes?.length ?? 0
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), phases.length)
  assert.equal(stages.find(s => s.id === 'walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist in the requirements stage', () => {
  const requirementIds = new Set(storyGuide.guidedTutorial.stages.find(s => s.id === 'requirements').scenes.map(s => s.id))
  for (const id of ['edge-single-value', 'edge-uniform-odd', 'edge-no-fair']) assert.ok(requirementIds.has(id), id)
})

test('implementation beats filter the matching trace phase', () => {
  for (const [sceneId, phase] of Object.entries(PHASE_OF_SCENE)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run })
    assert.ok(beats.length >= 1, sceneId)
    for (const beat of beats) assert.equal(beat.step.phase, phase)
    assert.equal(beats.length, run.frames.filter(f => f.phase === phase).length)
  }
})

test('examples are unique, at most six, and match the edge inputs', () => {
  assert.ok(EXAMPLE_LIST.length <= 6)
  assert.equal(new Set(EXAMPLE_LIST.map(e => e.input)).size, EXAMPLE_LIST.length)
  assert.equal(EXAMPLE_LIST.length, Object.keys(EDGE_EXAMPLES).length)
})

test('authored edge answers match the solver', () => {
  assert.equal(buildTrace(EDGE_EXAMPLES.single.input).result, 1)
  assert.equal(buildTrace(EDGE_EXAMPLES.uniformOdd.input).result, 3)
  assert.equal(buildTrace(EDGE_EXAMPLES.noFair.input).result, 0)
})
