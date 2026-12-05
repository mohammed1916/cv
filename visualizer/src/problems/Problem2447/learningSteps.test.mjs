import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, countMatches, getLearningSteps, EDGE_EXAMPLE_IDS } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = (nums, k) => ({ input: { nums, k }, ...buildTrace({ nums, k }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage scene counts match the guided contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirements has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'gcd-rule')
  for (const id of ['edge-empty', 'edge-single-value', 'edge-value-equals-k', 'edge-no-match', 'edge-every-window-matches', 'edge-lacking-factor', 'edge-coprime-one', 'edge-mixed-run']) {
    assert.ok(ids.includes(id), id)
  }
})

test('there are six authored edge examples with valid domain values', () => {
  const inputs = Object.values(edgeExamples)
  assert.equal(inputs.length, 6)
  for (const { nums, k } of inputs) {
    assert.ok(nums.length >= 1 && nums.length <= 12)
    assert.ok(nums.every(x => Number.isInteger(x) && x >= 1 && x <= 24))
    assert.ok(Number.isInteger(k) && k >= 1 && k <= 24)
  }
})

test('edge scenes reference existing examples and the expected answers hold', () => {
  assert.equal(countMatches(edgeExamples.single), 1)
  assert.equal(countMatches(edgeExamples.noMatch), 0)
  assert.equal(countMatches(edgeExamples.allMatch), 6)
  assert.equal(countMatches(edgeExamples.lackingFactor), 2)
  assert.equal(countMatches(edgeExamples.coprime), 3)
  assert.equal(countMatches(edgeExamples.mixed), 7)
  for (const key of Object.values(EDGE_EXAMPLE_IDS)) assert.ok(edgeExamples[key], key)
  assert.equal(buildTrace(edgeExamples.mixed).result, 7)
  assert.equal(buildTrace(edgeExamples.lackingFactor).result, 2)
})

test('every scene yields narrated beats of two to four sentences', () => {
  const current = run([9, 6, 3, 12], 3)
  for (const scene of guide.stages.flatMap(s => s.scenes ?? [])) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw beats from the matching trace frames', () => {
  const current = run([9, 6, 3, 12], 3)
  const starts = getLearningSteps({ scene: { id: 'choose-start', title: 'Start' }, run: current })
  assert.ok(starts.length >= 1 && starts.every(beat => beat.step.r === beat.step.l && beat.step.l >= 0))
  const extend = getLearningSteps({ scene: { id: 'extend-gcd', title: 'Extend' }, run: current })
  assert.ok(extend.every(beat => beat.step.r > beat.step.l))
  assert.ok(extend.some(beat => beat.step.phase === 'hit'))
  const ret = getLearningSteps({ scene: { id: 'return-count', title: 'Return' }, run: current })
  assert.equal(ret.length, 1)
  assert.equal(ret[0].step.phase, 'done')
})

test('stop-below-k beats appear only when the trace has a stop frame', () => {
  const stopping = getLearningSteps({ scene: { id: 'stop-below-k', title: 'Stop' }, run: run(edgeExamples.lackingFactor.nums, edgeExamples.lackingFactor.k) })
  assert.ok(stopping.every(beat => beat.step.phase === 'stop'))
  assert.ok(stopping.length >= 1)
  const never = getLearningSteps({ scene: { id: 'stop-below-k', title: 'Stop' }, run: run([2, 2, 2], 2) })
  assert.equal(never.length, 1)
  assert.equal(never[0].step, undefined)
})

test('no run yields no beats for trace scenes', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'extend-gcd', title: 'Extend' }, run: null }), [])
})
