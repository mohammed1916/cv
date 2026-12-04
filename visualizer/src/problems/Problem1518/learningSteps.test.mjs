import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_CASES, edgeRun, IMPLEMENTATION_PHASES } from './learningSteps.js'

const here = fileURLToPath(new URL('.', import.meta.url))
const guide = JSON.parse(readFileSync(here + 'storyGuide.json', 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const sample = buildTrace({ numBottles: 10, numExchange: 3 })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('guided stages come in the required order', () => {
  assert.deepEqual(guide.stages.map(item => item.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.length >= 8)
  for (const edge of EDGE_CASES) assert.ok(ids.includes(edge.id), edge.id)
  assert.equal(EDGE_CASES.length, ids.length)
})

test('intuition, alternatives and selection meet their minimum scene counts', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const item of guide.stages) {
    if (item.source) continue
    for (const scene of item.scenes) {
      const beats = getLearningSteps({ scene, run: sample })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const implementation = stage('implementation').scenes
  assert.equal(implementation.length, Object.keys(IMPLEMENTATION_PHASES).length)
  for (const scene of implementation) {
    const phase = IMPLEMENTATION_PHASES[scene.id]
    assert.ok(phase, scene.id)
    const expected = sample.frames.filter(frame => frame.phase === phase)
    const beats = getLearningSteps({ scene, run: sample })
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, index) => assert.equal(beat.step, expected[index]))
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const edge of EDGE_CASES) {
    const run = edgeRun(edge.id)
    assert.equal(run.result, edge.answer, edge.id)
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: sample })
    assert.ok(beat.narration.includes(`the total is ${edge.answer}.`), edge.id)
  }
})

test('index examples are unique, within the limit, and parse', () => {
  const source = readFileSync(here + 'index.jsx', 'utf8')
  const inputs = [...source.matchAll(/input: '([^']+)'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) {
    const parsed = JSON.parse(input)
    assert.ok(Number.isInteger(parsed.numBottles) && Number.isInteger(parsed.numExchange), input)
  }
})
