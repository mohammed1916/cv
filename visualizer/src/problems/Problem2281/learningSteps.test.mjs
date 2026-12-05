import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = strength => ({ input: { strength }, ...buildTrace({ strength }) })
const brute = strength => {
  let total = 0n
  for (let i = 0; i < strength.length; i++) {
    let min = Infinity, sum = 0n
    for (let j = i; j < strength.length; j++) { min = Math.min(min, strength[j]); sum += BigInt(strength[j]); total += BigInt(min) * sum }
  }
  return Number(total % 1000000007n)
}

test('the guide has the required stage scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes.filter(s => s.id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.source), ['algorithm-trace-filtered', 'algorithm-trace-filtered'])
  assert.equal(stage('walkthrough').scenes[0].source, 'algorithm-trace')
})

test('every edge case scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run([3, 1, 3, 1]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(b => b.narration && b.title), scene.id)
  }
})

test('edge examples are authored, valid strengths with exact answers', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const strength of Object.values(edgeExamples)) {
    assert.ok(strength.length >= 1 && strength.length <= 12)
    assert.ok(strength.every(x => Number.isInteger(x) && x >= 1 && x <= 20))
    assert.equal(buildTrace({ strength }).result, brute(strength))
  }
  assert.equal(buildTrace({ strength: edgeExamples.single }).result, 49)
  assert.equal(buildTrace({ strength: [2, 2] }).result, 16)
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = run([3, 1, 3, 1])
  const owners = getLearningSteps({ scene: { id: 'weakest-owners', title: 'Owners' }, run: current })
  assert.equal(owners.length, 4)
  assert.ok(owners.every(b => b.step.phase === 'weakest'))
  const total = getLearningSteps({ scene: { id: 'total-result', title: 'Total' }, run: current })
  assert.equal(total.length, 1)
  assert.equal(total[0].step.phase, 'done')
})

test('walkthrough covers every trace frame', () => {
  const current = run([5, 2, 9, 4, 7])
  const beats = getLearningSteps({ scene: { id: 'walkthrough-trace', title: 'Trace' }, run: current })
  assert.equal(beats.length, current.frames.length)
})

test('the narration of each beat is two to four sentences', () => {
  const beats = getLearningSteps({ scene: { id: 'weakest-owners', title: 'Owners' }, run: run([6, 1, 4, 4, 2]) })
  for (const beat of beats) {
    const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
    assert.ok(sentences >= 2 && sentences <= 4, beat.narration)
  }
})
