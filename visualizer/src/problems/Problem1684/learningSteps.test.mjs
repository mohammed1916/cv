import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const scenes = stages.flatMap(s => (s.scenes ?? []).map(scene => ({ ...scene, stage: s.id })))
const run = buildTrace({ allowed: 'ab', words: ['ab', 'ba', 'ca'] })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene yields at least one beat of 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('stage scene counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique across the guide', () => {
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist and each has an edge input that parses', () => {
  const edgeScenes = stage('requirements').scenes.filter(s => s.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 5)
  for (const scene of edgeScenes) {
    assert.ok(EDGE_EXAMPLES[scene.id], scene.id)
    assert.doesNotThrow(() => parseInput(JSON.stringify(EDGE_EXAMPLES[scene.id])))
  }
})

test('implementation beats filter the matching trace frames', () => {
  const impl = stage('implementation').scenes
  assert.deepEqual(impl.map(s => s.id.replace('trace-', '')), ['start', 'letter', 'reject', 'accept', 'done'])
  for (const scene of impl) {
    const phase = scene.id.replace('trace-', '')
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length > 0, scene.id)
    for (const beat of beats) assert.equal(beat.step.phase, phase)
  }
})

test('the edge beat states the answer from the solver', () => {
  const beat = getLearningSteps({ scene: { id: 'edge-all-violate', title: 'x' }, run })[0]
  assert.match(beat.narration, /The answer is 0\./)
})

test('workspace examples are at most six, unique, and parse', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']+)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.doesNotThrow(() => parseInput(input))
})
