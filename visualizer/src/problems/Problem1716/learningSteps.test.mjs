import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, examples } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, depositOn } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = id => stages.flatMap(s => s.scenes ?? []).find(s => s.id === id)
const allScenes = stages.flatMap(s => s.scenes ?? [])
const run = buildTrace(22)

test('guided stages run in the required order', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  const count = id => stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 3)
})

test('every scene id is unique', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with 2 to 4 sentences for fixed text', () => {
  for (const scene of allScenes) {
    if (scene.id.startsWith('impl-')) continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=\.)\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
    }
  }
})

test('every scene yields a beat for a real run', () => {
  for (const scene of allScenes) {
    assert.ok(getLearningSteps({ scene, run }).length >= 1, scene.id)
  }
})

test('edge scenes exist and have example inputs', () => {
  const edges = allScenes.filter(s => s.id.startsWith('edge-'))
  assert.equal(edges.length, 3)
  for (const scene of edges) {
    assert.ok(sceneOf(scene.id), scene.id)
    assert.ok(EDGE_EXAMPLES[scene.id], scene.id)
  }
})

test('edge example inputs are distinct and belong to the examples list', () => {
  const values = Object.values(EDGE_EXAMPLES)
  assert.equal(new Set(values).size, values.length)
  const listed = new Set(examples.map(e => e.input))
  for (const v of values) assert.ok(listed.has(v), v)
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(e => e.input)).size, examples.length)
})

test('implementation beats filter the matching trace phase', () => {
  const expected = { 'impl-start': 'start', 'impl-deposit': 'deposit', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: sceneOf(id), run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], id))
  }
  assert.equal(getLearningSteps({ scene: sceneOf('impl-deposit'), run }).length, 22)
  assert.deepEqual(getLearningSteps({ scene: sceneOf('impl-deposit'), run: null }), [])
})

test('deposit narration matches the trace amounts', () => {
  const beats = getLearningSteps({ scene: sceneOf('impl-deposit'), run })
  beats.forEach(beat => assert.equal(beat.step.amount, depositOn(beat.step.day)))
  assert.ok(beats[7].narration.includes('Monday restarts'))
})

test('worked checks for the authored edge and requirement facts', () => {
  assert.equal(buildTrace(1).result, 1)
  assert.equal(buildTrace(7).result, 28)
  assert.equal(buildTrace(8).result, 30)
  assert.equal(buildTrace(13).result, 55)
  assert.equal(depositOn(7), 2)
  assert.equal(depositOn(6), 7)
})
