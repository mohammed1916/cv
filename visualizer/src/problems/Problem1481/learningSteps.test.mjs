import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ arr: [7, 7, 8, 9, 9, 9, 10, 10], k: 4 })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)
const IMPLEMENTATION = { setup: 'start', tally: 'count', 'sort-counts': 'sort', 'remove-group': 'remove', 'stop-early': 'stop', 'return-count': 'done' }

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8)
  for (const id of Object.keys(EDGE_CASES)) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('stage counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, Object.keys(IMPLEMENTATION).length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.id === 'walkthrough') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  for (const [id, phase] of Object.entries(IMPLEMENTATION)) {
    for (const input of [current.input, { arr: [1, 2, 3], k: 0 }, { arr: [6, 6, 6], k: 3 }, { arr: [5, 5, 5, 9, 9], k: 1 }]) {
      const beats = getLearningSteps({ scene: { id, title: id }, run: run(input) })
      assert.ok(beats.length >= 1, id)
      for (const beat of beats) {
        if (beat.fallback) continue
        assert.equal(beat.step.phase, phase, `${id} on ${JSON.stringify(input)}`)
      }
    }
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    const scene = { id, title: id }
    assert.equal(buildTrace(parseInput(JSON.stringify(edge.input))).result, edge.answer, id)
    const [beat] = getLearningSteps({ scene, run: current })
    assert.equal(beat.narration.endsWith(`The answer is ${edge.answer}.`), true, id)
    assert.deepEqual(beat.input, edge.input)
  }
})

test('the displayed examples are unique, valid and no more than six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '(\{[^']*\})'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, String(inputs.length))
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
})
