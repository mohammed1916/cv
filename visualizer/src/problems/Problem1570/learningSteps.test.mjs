import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id)?.scenes ?? []
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const run = buildTrace({ a: [3, 0, -2, 0, 4], b: [1, 5, 2, 0, -1] })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene in the guide yields at least one beat with narration', () => {
  for (const scene of allScenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) assert.ok(beat.narration.trim().length > 0, scene.id)
  }
})

test('narration beats have 2 to 4 sentences', () => {
  for (const scene of allScenes) {
    if (scene.source) continue
    for (const beat of getLearningSteps({ scene, run })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${beat.narration}`)
    }
  }
})

test('requirement stage has at least 8 scenes with unique ids', () => {
  const ids = scenesOf('requirements').map(scene => scene.id)
  assert.ok(ids.length >= 8)
  assert.equal(new Set(ids).size, ids.length)
})

test('stage minimums match the brief', () => {
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 5)
})

test('edge scenes exist and each has a fixed example input', () => {
  const edgeScenes = scenesOf('requirements').filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 4)
  for (const scene of edgeScenes) assert.ok(edgeExamples[scene.id], scene.id)
})

test('edge example inputs are valid and their narration states the solver result', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    assert.equal(input.a.length, input.b.length, id)
    const solved = buildTrace(input).result
    const beat = getLearningSteps({ scene: { id, title: id }, run: null })[0]
    assert.ok(beat.narration.endsWith(`The dot product is ${solved}.`), `${id}: ${beat.narration}`)
  }
})

test('implementation beats filter the matching trace phase', () => {
  const phaseOf = { 'impl-start': 'start', 'impl-store': 'store', 'impl-scan': 'scan', 'impl-match': 'match', 'impl-done': 'done' }
  const sample = buildTrace({ a: [2, 0, 1], b: [3, 4, 0] })
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
    }
    const expected = sample.frames.filter(frame => frame.phase === phase).length
    if (expected) assert.equal(beats.length, expected, id)
  }
})

test('the match scene explains the no-match case', () => {
  const none = buildTrace({ a: [1, 0], b: [0, 2] })
  const beats = getLearningSteps({ scene: { id: 'impl-match', title: 'Add a product' }, run: none })
  assert.equal(beats.length, 1)
  assert.match(beats[0].narration, /stays at zero/)
})
