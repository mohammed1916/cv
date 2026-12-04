import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// A run for the implementation scenes: the trace of a small example.
const run = buildTrace({ nums: [4, 9, 2, 7] })

test('the guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('requirements have at least eight distinct edge scenes, each with an example', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ids) assert.ok(EDGE_EXAMPLES[id], `missing example for ${id}`)
  assert.deepEqual(Object.keys(EDGE_EXAMPLES).sort(), [...ids].sort())
})

test('intuition, alternatives and selection meet their scene counts', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
})

test('every scene except the walkthrough yields at least one beat', () => {
  for (const s of guide.stages) {
    if (s.source === 'algorithm-trace') continue
    for (const scene of s.scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    }
  }
})

test('text scenes narrate in two to four sentences', () => {
  for (const s of guide.stages) {
    if (['implementation', 'walkthrough'].includes(s.id)) continue
    for (const scene of s.scenes) {
      for (const beat of getLearningSteps({ scene, run })) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching trace phases', () => {
  const expected = { 'start-state': 'start', 'read-value': 'scan', 'update-top-two': 'update', 'form-product': 'answer', 'return-answer': 'done' }
  for (const scene of stage('implementation').scenes) {
    if (scene.id === 'walkthrough') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.equal(beat.step.phase, expected[scene.id], scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, { nums, answer }] of Object.entries(EDGE_EXAMPLES)) {
    const result = buildTrace({ nums }).result
    assert.equal(result, answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beat.narration.includes(`which is ${answer}.`), id)
  }
})

test('the edge examples cover distinct inputs', () => {
  const keys = Object.values(EDGE_EXAMPLES).map(e => JSON.stringify(e.nums))
  assert.equal(new Set(keys).size, keys.length)
})
