import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, EDGE_EXAMPLE_INPUTS, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const allScenes = stages.flatMap(s => s.scenes ?? [])
const run = buildTrace({ s: 'aababb' })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stages appear in the required order', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, run.frames.filter((f, i, all) => all.findIndex(g => g.phase === f.phase) === i).length)
})

test('every scene yields at least one beat with narration', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
  }
})

test('narration is two to four sentences per beat', () => {
  for (const scene of allScenes) {
    for (const beat of getLearningSteps({ scene, run })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences: ${beat.narration}`)
    }
  }
})

test('edge scenes exist in the requirements stage and each has an example', () => {
  const requirementIds = stage('requirements').scenes.map(s => s.id)
  const edgeIds = Object.keys(EDGE_EXAMPLES)
  assert.equal(edgeIds.length, 6)
  for (const id of edgeIds) assert.ok(requirementIds.includes(id), id)
})

test('edge examples are unique, at most six, and match the solver', () => {
  assert.ok(EDGE_EXAMPLE_INPUTS.length <= 6)
  const keys = EDGE_EXAMPLE_INPUTS.map(input => input.s)
  assert.equal(new Set(keys).size, keys.length)
  for (const { s, answer } of Object.values(EDGE_EXAMPLES)) {
    assert.equal(buildTrace({ s }).result, answer, s)
  }
})

test('implementation beats filter the matching trace phase', () => {
  for (const scene of stage('implementation').scenes) {
    const phase = scene.id.replace('phase-', '')
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
  }
})

test('phase beats are empty without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'phase-inspect', title: 'x' }, run: null }), [])
})
