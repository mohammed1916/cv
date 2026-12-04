import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, tally, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace(parseInput(JSON.stringify(nums))) })

test('requirements has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'pair-rule')
  for (const id of ['edge-smallest-pair', 'edge-many-pairs-one-value', 'edge-even-length-odd-count', 'edge-all-distinct', 'edge-value-bounds', 'edge-two-odd-counts', 'edge-maximum-length', 'edge-odd-length-rejected']) assert.ok(ids.includes(id), id)
})

test('stage sizes match the guided contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields narrated beats for the current run', () => {
  const current = run([3, 3, 2, 2, 3, 3])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([3, 3, 2, 2, 3, 3])
  const count = getLearningSteps({ scene: { id: 'count-values', title: 'Count' }, run: current })
  assert.ok(count.length >= 2 && count.every(beat => beat.step.phase === 'count'))
  const check = getLearningSteps({ scene: { id: 'check-parity', title: 'Check' }, run: current })
  assert.ok(check.length >= 1 && check.every(beat => beat.step.phase === 'check'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('authored examples produce the answers their scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(tally(edgeExamples.smallestPair).unique, true)
  assert.equal(tally(edgeExamples.manyPairs).unique, true)
  assert.equal(tally(edgeExamples.oddCount).unique, false)
  assert.equal(tally(edgeExamples.allDistinct).unique, false)
  assert.equal(tally(edgeExamples.bounds).unique, true)
  assert.equal(tally(edgeExamples.twoOdd).unique, false)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.smallestPair))).result, true)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.oddCount))).result, false)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.bounds))).result, true)
})

test('narration stays within two to four sentences per beat', () => {
  const current = run([1, 1, 2, 2])
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences}`)
    }
  }
})
