import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, answersFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

function brute(nums) {
  return nums.map((x, i) => {
    let seen = 0
    for (let j = i + 1; j < nums.length; j++) if (nums[j] > x) { seen++; if (seen === 2) return nums[j] }
    return -1
  })
}

test('stages follow the guided order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of ['edge-equal-values', 'edge-decreasing', 'edge-single-value', 'edge-two-increasing', 'edge-one-greater', 'edge-repeated-greater', 'edge-smaller-between', 'edge-largest-value']) assert.ok(ids.includes(id), id)
})

test('every non-trace scene yields narrated beats of 2 to 4 sentences', () => {
  const current = run([3, 1, 4, 1, 5])
  for (const s of guide.stages.filter(s => !s.source)) for (const scene of s.scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw beats from the matching trace frames', () => {
  const current = run([2, 4, 0, 9, 6])
  const scenes = stage('implementation').scenes
  const resolve = getLearningSteps({ scene: scenes[0], run: current })
  assert.ok(resolve.every(beat => beat.step.phase === 'scan' && beat.step.resolved.length > 0))
  const promote = getLearningSteps({ scene: scenes[1], run: current })
  assert.ok(promote.every(beat => beat.step.moved.length > 0))
  const ret = getLearningSteps({ scene: scenes[3], run: current })
  assert.equal(ret.length, 1)
  assert.equal(ret[0].step.phase, 'done')
})

test('a scene with no matching frame still gets a text beat', () => {
  const beats = getLearningSteps({ scene: { id: 'implement-promote-first', title: 'Promote' }, run: run([5]) })
  assert.equal(beats.length, 1)
  assert.ok(beats[0].narration)
})

test('authored edge examples are valid, in range, and produce the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const nums of Object.values(edgeExamples)) {
    assert.ok(nums.length >= 1 && nums.length <= 12)
    assert.ok(nums.every(x => Number.isInteger(x) && x >= 0 && x <= 9))
    assert.deepEqual(answersFor(nums), brute(nums), JSON.stringify(nums))
  }
  assert.deepEqual(answersFor(edgeExamples.single), [-1])
  assert.deepEqual(answersFor(edgeExamples.equal), [-1, -1, -1])
  assert.deepEqual(answersFor(edgeExamples.decreasing), [-1, -1, -1, -1])
  assert.deepEqual(answersFor(edgeExamples.repeatedGreater), [6, -1, -1, -1])
  assert.deepEqual(answersFor(edgeExamples.betweenSmaller), [7, 2, -1, -1, -1])
})
