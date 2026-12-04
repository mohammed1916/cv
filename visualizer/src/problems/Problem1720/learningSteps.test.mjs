import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, EDGE_INPUTS, IMPLEMENTATION_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = stage => stage.scenes ?? []
const allScenes = stages.flatMap(sceneOf)
const byId = id => stages.find(stage => stage.id === id)
const defaultRun = buildTrace(parseInput(examples[0].input))
const runFor = scene => (EDGE_INPUTS[scene.id] ? buildTrace(parseInput(EDGE_INPUTS[scene.id])) : defaultRun)
const sentences = text => (text.match(/[.!?](?=\s|$)/g) ?? []).length

test('every scene yields at least one beat with a 2 to 4 sentence narration', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: runFor(scene) })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('stage counts match the brief', () => {
  assert.ok(sceneOf(byId('requirements')).length >= 8)
  assert.ok(sceneOf(byId('intuition')).length >= 3)
  assert.ok(sceneOf(byId('alternatives')).length >= 3)
  assert.equal(sceneOf(byId('selection')).length, 1)
  assert.equal(sceneOf(byId('implementation')).length, 3)
  assert.equal(byId('walkthrough').source, 'algorithm-trace')
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('scene ids are unique', () => {
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist, are in requirements, and use distinct authored examples', () => {
  const edge = sceneOf(byId('requirements')).filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edge.length >= 4)
  for (const scene of edge) assert.ok(EDGE_INPUTS[scene.id], `no input for ${scene.id}`)
  const inputs = Object.values(EDGE_INPUTS)
  assert.equal(new Set(inputs).size, inputs.length)
  const authored = new Set(examples.map(example => example.input))
  for (const input of inputs) assert.ok(authored.has(input))
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(example => example.input)).size, examples.length)
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace(parseInput(examples[0].input))
  for (const [sceneId, { phase }] of Object.entries(IMPLEMENTATION_PHASES)) {
    const scene = { id: sceneId, title: sceneId }
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, sceneId)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
    assert.ok(beats.every(beat => beat.step.phase === phase))
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-step', title: 'x' }, run }).length, JSON.parse(examples[0].input).encoded.length)
})

test('no run gives no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-step', title: 'x' }, run: null }), [])
})
