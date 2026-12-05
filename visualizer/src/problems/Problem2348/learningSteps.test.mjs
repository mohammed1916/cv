import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { edgeExamples, countZeroFilled, zeroRuns, getLearningSteps } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const sentences = text => text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean).length

test('2348 authored edge examples are six non-empty integer arrays', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const nums of values) {
    assert.ok(nums.length >= 1 && nums.length <= 16)
    assert.ok(nums.every(x => Number.isInteger(x) && x >= -3 && x <= 3))
  }
})

test('2348 guided stages have the required scene counts', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('2348 requirements hold one rule and one scene per edge case', () => {
  const [rule, ...edges] = stage('requirements').scenes
  assert.equal(rule.id, 'zero-rule')
  assert.equal(edges.length, 8)
  assert.ok(edges.every(scene => scene.id.startsWith('edge-')))
  assert.equal(new Set(edges.map(scene => scene.id)).size, 8)
})

test('2348 implementation scenes follow the trace phases', () => {
  const scenes = stage('implementation').scenes
  assert.deepEqual(scenes.map(s => s.phase), ['zero', 'break', 'done'])
  assert.ok(scenes.every(s => s.source === 'algorithm-trace-filtered'))
})

test('2348 implementation beats come from the matching trace frames', () => {
  const run = buildTrace({ nums: [0, 0, 1, 0, 0, 0] })
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === scene.phase).length
    assert.equal(beats.length, expected, scene.id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4)
  }
  assert.deepEqual(getLearningSteps({ scene: stage('implementation').scenes[0], run: null }), [])
})

test('2348 every explanation scene narrates in two to four sentences', () => {
  const run = buildTrace({ nums: [0, 0, 1, 0] })
  const explanation = stages.filter(s => s.scenes && s.id !== 'implementation').flatMap(s => s.scenes)
  assert.equal(explanation.length, 18)
  for (const scene of explanation) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id}: ${n} sentences`)
    }
  }
})

test('2348 zero-run helpers agree with brute force', () => {
  const brute = nums => {
    let total = 0
    for (let i = 0; i < nums.length; i++) for (let j = i; j < nums.length; j++) if (nums.slice(i, j + 1).every(x => x === 0)) total++
    return total
  }
  for (const nums of [...Object.values(edgeExamples), [1, 3, 0, 0, 2, 0, 0, 4]]) {
    assert.equal(countZeroFilled(nums), brute(nums), JSON.stringify(nums))
    assert.equal(zeroRuns(nums).reduce((sum, r) => sum + r.contribution, 0), brute(nums))
  }
})

test('2348 edge scenes teach the authored examples', () => {
  const totals = {
    'edge-single-zero': 1,
    'edge-single-nonzero': 0,
    'edge-all-zeros': 10,
    'edge-no-zeros': 0,
    'edge-broken-run': 5,
    'edge-negative-values': 3,
  }
  for (const [id, total] of Object.entries(totals)) {
    const scene = stage('requirements').scenes.find(s => s.id === id)
    const [beat] = getLearningSteps({ scene, run: null })
    assert.equal(countZeroFilled(beat.example), total, id)
  }
})
