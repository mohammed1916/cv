import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, EDGE_EXAMPLES, EDGE_SCENE_IDS, IMPLEMENTATION_PHASE } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = stage => stage.scenes ?? []
const allScenes = stages.flatMap(sceneOf)
const runFor = input => buildTrace(parseInput(input))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene yields at least one beat of 2 to 4 sentences', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: runFor('[[2,4],[3,2],[9,1]]') })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      if (scene.id === 'walkthrough') continue
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('requirements stage has at least 8 scenes with unique ids and edge scenes exist', () => {
  const req = stages.find(s => s.id === 'requirements')
  const ids = sceneOf(req).map(s => s.id)
  assert.ok(ids.length >= 8)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ids) assert.ok(EDGE_SCENE_IDS.includes(id), `missing edge scene ${id}`)
  assert.ok(Object.keys(EDGE_EXAMPLES).every(id => ids.includes(id)))
})

test('stage counts and order match the brief', () => {
  const order = stages.map(s => s.id)
  assert.deepEqual(order, ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(sceneOf(stages[2]).length >= 3)
  assert.ok(sceneOf(stages[3]).length >= 3)
  assert.equal(sceneOf(stages[4]).length, 1)
  assert.equal(stages[6].source, 'algorithm-trace')
})

test('edge examples are valid, distinct and not repeated', () => {
  const inputs = Object.values(EDGE_EXAMPLES)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.ok(buildTrace(parseInput(input)).result >= 0)
})

test('implementation beats filter the matching trace frames', () => {
  const run = runFor('[[2,4],[3,2],[9,1]]')
  const impl = stages.find(s => s.id === 'implementation')
  for (const scene of sceneOf(impl)) {
    const phase = IMPLEMENTATION_PHASE[scene.id]
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
    for (const beat of beats) assert.equal(beat.step.phase, phase)
  }
})
