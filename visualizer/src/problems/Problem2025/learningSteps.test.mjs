import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeInputs, answerFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = nums => ({ input: { nums, k: 2 }, ...buildTrace({ nums, k: 2 }) })
// Independent oracle: try the original and every single replacement, counting balanced splits directly.
function oracle(nums, k) {
  const count = arr => {
    let c = 0
    for (let p = 1; p < arr.length; p++) {
      const left = arr.slice(0, p).reduce((a, b) => a + b, 0)
      const right = arr.slice(p).reduce((a, b) => a + b, 0)
      if (left === right) c++
    }
    return c
  }
  let best = count(nums)
  for (let i = 0; i < nums.length; i++) {
    const copy = nums.slice()
    copy[i] = k
    best = Math.max(best, count(copy))
  }
  return best
}

test('the guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('requirements').scenes.some(scene => scene.id === 'change-rule'))
  assert.ok(stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-')).length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.deepEqual(stage('selection').scenes.map(scene => scene.id), ['chosen-strategy'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement scene produces a narrated beat', () => {
  const current = run([5, 1, 4, -2])
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge case scene has an authored input, and the example stays within the limit', () => {
  const edgeScenes = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  for (const scene of edgeScenes) assert.ok(edgeInputs[scene.id], scene.id)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge examples produce the answers the scenes describe', () => {
  assert.equal(answerFor(edgeExamples.keepOriginal), 1)
  assert.equal(answerFor(edgeExamples.oneSplit), 1)
  assert.equal(answerFor(edgeExamples.noBalance), 0)
  assert.equal(answerFor(edgeExamples.sameValue), 0)
  assert.equal(answerFor(edgeExamples.negativeK), 2)
  assert.equal(answerFor(edgeExamples.zeroRun), 2)
  for (const input of Object.values(edgeExamples)) {
    assert.equal(answerFor(input), oracle(input.nums, input.k), JSON.stringify(input))
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([5, 1, 4, -2])
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.step, scene.id)
      assert.equal(beat.step.phase, scene.id)
      assert.ok(current.frames.includes(beat.step), scene.id)
    }
  }
})

test('the change phase narrates one beat per index', () => {
  const current = run([5, 1, 4, -2])
  const beats = getLearningSteps({ scene: { id: 'change', title: 'Change' }, run: current })
  assert.equal(beats.length, current.input.nums.length)
})
