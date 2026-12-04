import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Brute force: square each position in turn and take the best nonempty subarray sum.
function brute(nums) {
  let best = -Infinity
  for (let k = 0; k < nums.length; k++) {
    const modified = nums.map((v, i) => (i === k ? v * v : v))
    for (let a = 0; a < modified.length; a++) {
      let sum = 0
      for (let b = a; b < modified.length; b++) {
        sum += modified[b]
        best = Math.max(best, sum)
      }
    }
  }
  return best
}

test('every requirement edge case has its own scene and each yields an example beat', () => {
  const edges = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `only ${edges.length} edge scenes`)
  assert.equal(new Set(edges.map(scene => scene.id)).size, edges.length)
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: null })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].title && beats[0].narration, scene.id)
    const count = sentences(beats[0].narration)
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    assert.ok(Array.isArray(beats[0].example), scene.id)
  }
})

test('the requirements stage has at least eight scenes and every other stage has its minimum', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('each requirement and text scene yields a narrated beat', () => {
  const scenes = ['problem', 'requirements', 'intuition', 'alternatives', 'selection'].flatMap(id => stage(id).scenes)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: null })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation beats come from the trace frames with the matching phase', () => {
  const nums = [3, -5, 2, -1]
  const run = buildTrace(nums)
  const scenes = stage('implementation').scenes
  for (const scene of scenes) {
    const expected = run.frames.filter(frame => frame.phase === scene.id)
    const beats = getLearningSteps({ scene, run })
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i], scene.id)
      assert.equal(beat.step.phase, scene.id)
      assert.ok(beat.narration.includes(expected[i].message), scene.id)
    })
  }
  assert.deepEqual(getLearningSteps({ scene: scenes[0], run: null }), [])
})

test('edge examples are at most six authored inputs and produce the answers the scenes describe', () => {
  const keys = Object.keys(edgeExamples)
  assert.ok(keys.length <= 6)
  const expected = { single: 9, oneNegative: 12, zerosOnly: 0, allPositive: 12, allNegative: 25, bigNegative: 46 }
  for (const key of keys) {
    const nums = edgeExamples[key]
    assert.equal(buildTrace(nums).result, expected[key], key)
    assert.equal(brute(nums), expected[key], `brute ${key}`)
  }
})

test('edge scene narrations name the answer their example produces', () => {
  const edges = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  for (const scene of edges) {
    const [beat] = getLearningSteps({ scene, run: null })
    assert.ok(beat.narration.includes(`gives ${beat.answer}.`), scene.id)
    assert.equal(beat.answer, buildTrace(beat.example).result, scene.id)
  }
})
