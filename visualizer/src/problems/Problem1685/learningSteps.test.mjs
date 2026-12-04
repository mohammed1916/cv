import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = nums => buildTrace(nums)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('guided stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
})

test('every scene id is unique', () => {
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every non-trace scene yields a beat with 2 to 4 sentences', () => {
  const current = run([1, 4, 6, 9])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('edge scenes exist in the requirements stage and use the edge examples', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of ['edge-one-value', 'edge-all-equal', 'edge-two-extremes', 'edge-negative-duplicates']) assert.ok(ids.includes(id), id)
  for (const nums of Object.values(edgeExamples)) {
    assert.ok(nums.length >= 1 && nums.length <= 12)
    assert.ok(nums.every((v, i) => i === 0 || nums[i - 1] <= v))
  }
  assert.equal(new Set(Object.values(edgeExamples).map(n => JSON.stringify(n))).size, Object.keys(edgeExamples).length)
  assert.deepEqual(run(edgeExamples.single).result, [0])
  assert.deepEqual(run(edgeExamples.allEqual).result, [0, 0, 0, 0])
  assert.deepEqual(run(edgeExamples.twoExtremes).result, [200, 200])
})

test('implementation beats filter the frames of their own phase', () => {
  const current = run([1, 4, 6, 9])
  for (const scene of stage('implementation').scenes) {
    const phase = { 'impl-start': 'start', 'impl-scan': 'scan', 'impl-add': 'add', 'impl-move': 'move', 'impl-done': 'done' }[scene.id]
    const beats = getLearningSteps({ scene, run: current })
    const expected = current.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, scene.id)
    assert.ok(beats.every(beat => beat.step.phase === phase), scene.id)
  }
})

test('the add beat shows the gap arithmetic for its index', () => {
  const [beat] = getLearningSteps({ scene: { id: 'impl-add', title: 'Add' }, run: run([1, 4, 6, 9]) }).slice(0, 1)
  assert.match(beat.narration, /The left gap is 1 × 0 − 0 = 0/)
})
