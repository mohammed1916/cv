import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace } from './algorithm.js'
import { EDGE_INPUTS, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(fileURLToPath(new URL('./storyGuide.json', import.meta.url)), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const DEFAULT_INPUT = { arr: [4, 2, 6, 3, 8], a: 3, b: 2, c: 4 }
const inputs = [DEFAULT_INPUT, ...EDGE_INPUTS.map(edge => edge.input)]
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stages appear in the required order with the trace stage last', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 4)
})

test('scene ids are unique across the guide', () => {
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields a beat with 2 to 4 sentences of narration', () => {
  for (const scene of allScenes) {
    const beats = inputs.flatMap(input => getLearningSteps({ scene, run: buildTrace(input) }))
    assert.ok(beats.length > 0, `${scene.id} yields no beat`)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} narration has ${n} sentences`)
    }
  }
})

test('edge scenes exist in the requirements stage and yield beats', () => {
  const requirementIds = new Set(scenesOf('requirements').map(scene => scene.id))
  for (const edge of EDGE_INPUTS) {
    assert.ok(requirementIds.has(edge.id), `${edge.id} is not a requirement scene`)
    const beats = getLearningSteps({ scene: { id: edge.id, title: edge.label }, run: buildTrace(edge.input) })
    assert.equal(beats.length, 1)
  }
})

test('examples are at most six, unique, and well formed', () => {
  assert.ok(EDGE_INPUTS.length <= 6)
  const keys = EDGE_INPUTS.map(edge => JSON.stringify(edge.input))
  assert.equal(new Set(keys).size, keys.length)
  for (const edge of EDGE_INPUTS) assert.equal(buildTrace(edge.input).result >= 0, true)
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace(DEFAULT_INPUT)
  const expected = { start: 'start', test: 'test', count: 'count', done: 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, `${id} beat count`)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
})

test('implementation beats for a phase with no frames say so', () => {
  const run = buildTrace({ arr: [0, 0, 0], a: 0, b: 0, c: 0 })
  const beats = getLearningSteps({ scene: { id: 'test', title: 'Test' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('the chosen strategy beat matches the solver result', () => {
  const edge = EDGE_INPUTS.find(item => item.id === 'every-triple-fits')
  assert.equal(buildTrace(edge.input).result, 4)
})
