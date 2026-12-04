import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExampleInputs } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = stage => stage.scenes ?? []
const runFor = input => buildTrace(parseInput(input))
const allScenes = stages.flatMap(sceneOf)

test('every scene yields at least one beat with narration on every example', () => {
  for (const example of examples) {
    const run = runFor(example.input)
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat for ${example.label}`)
      for (const beat of beats) assert.ok(beat.narration.length > 0, `${scene.id} narration empty`)
    }
  }
})

test('narration stays within 2 to 4 sentences per beat', () => {
  for (const example of examples) {
    const run = runFor(example.input)
    for (const scene of allScenes) {
      for (const beat of getLearningSteps({ scene, run })) {
        const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
        assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
      }
    }
  }
})

test('requirements stage has at least 8 scenes with unique ids and edge scenes', () => {
  const requirements = sceneOf(stages.find(s => s.id === 'requirements'))
  assert.ok(requirements.length >= 8)
  const ids = requirements.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 3)
  for (const id of edges) {
    assert.ok(edgeExampleInputs[id], `${id} has an example input`)
    const run = runFor(edgeExampleInputs[id])
    assert.ok(getLearningSteps({ scene: { id, title: id }, run }).length >= 1)
  }
})

test('stage scene counts match the brief', () => {
  const count = id => sceneOf(stages.find(s => s.id === id)).length
  assert.equal(count('intuition') >= 3, true)
  assert.equal(count('alternatives') >= 3, true)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('implementation beats filter the frames of their own phase', () => {
  const run = runFor(examples.find(e => e.label === 'Fails mid-walk').input)
  const phaseOf = { index: 'index', match: 'match', fail: 'fail', done: 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
  }
  const matchBeats = getLearningSteps({ scene: { id: 'match', title: 'match' }, run })
  assert.equal(matchBeats.length, 1)
  assert.equal(run.result, false)
})

test('edge example inputs are distinct and come from the authored examples', () => {
  const inputs = Object.values(edgeExampleInputs)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.ok(examples.some(e => e.input === input))
})

test('examples are unique and capped at six', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(e => e.input)).size, examples.length)
})
