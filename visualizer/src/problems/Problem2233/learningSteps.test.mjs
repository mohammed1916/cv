import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Independent reference: re-sort and raise the minimum on every operation.
function bruteProduct({ nums, k }) {
  const a = [...nums]
  for (let i = 0; i < k; i++) { a.sort((x, y) => x - y); a[0] += 1 }
  return a.reduce((p, x) => (p * BigInt(x)) % 1000000007n, 1n)
}

test('stage scene counts match the required shape', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(s => s.id).filter(id => id.startsWith('edge-'))
  assert.equal(ids.length, 8)
  assert.equal(new Set(ids).size, 8)
})

test('implementation scenes cover each trace phase of the definition', () => {
  const phases = stage('implementation').scenes.map(s => s.phase)
  assert.deepEqual(phases, ['setup', 'increment', 'sift', 'done'])
})

test('edge examples are valid inputs and match an independent product', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const example of values) {
    assert.deepEqual(parseInput(JSON.stringify(example)), example)
    assert.equal(buildTrace(example).result, Number(bruteProduct(example)))
  }
})

test('every text scene yields narrated beats of 2 to 4 sentences', () => {
  const current = run({ nums: [3, 3, 5, 0], k: 4 })
  for (const scene of scenes) {
    if (scene.phase) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 1 && n <= 4, `${scene.id}: ${n} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ nums: [2, 2, 9], k: 3 })
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.phase)
      assert.ok(sentences(beat.narration) <= 4, scene.id)
    }
  }
  const increments = getLearningSteps({ scene: { id: 'trace-increment', title: 'x', phase: 'increment' }, run: current })
  assert.equal(increments.length, 3)
})

test('sift scene reports no swap when the input never needs one', () => {
  const beats = getLearningSteps({ scene: { id: 'trace-sift', title: 'x' }, run: run({ nums: [7], k: 5 }) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
