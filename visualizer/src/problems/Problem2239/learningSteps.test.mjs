import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps, answerFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/[.!?]+\s/).filter(part => part.trim()).length

test('the guided tutorial has the required stage shape and scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(Object.keys(edgeScenes).length, 8)
  for (const id of Object.keys(edgeScenes)) assert.ok(ids.includes(id), id)
})

test('legacy keys are kept in storyGuide.json', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) {
    assert.ok(key in legacy, key)
  }
})

test('every non-trace scene yields narrated beats of 2 to 4 sentences', () => {
  const current = run([3, 3, 3, 5, 5, 8])
  for (const scene of scenes) {
    if (scene.id === 'setup-best' || scene.id === 'scan-compare' || scene.id === 'return-best') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([-6, 5, -2, 9])
  const setup = getLearningSteps({ scene: { id: 'setup-best', title: 'Start' }, run: current })
  assert.ok(setup.length >= 1 && setup.every(beat => beat.step.phase === 'setup'))
  const scan = getLearningSteps({ scene: { id: 'scan-compare', title: 'Compare' }, run: current })
  assert.equal(scan.length, current.input.nums.length)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'return-best', title: 'Return' }, run: current })
  assert.ok(done.length >= 1 && done.every(beat => beat.step.phase === 'done'))
  for (const scene of ['setup-best', 'scan-compare', 'return-best']) {
    assert.deepEqual(getLearningSteps({ scene: { id: scene, title: scene }, run: null }), [])
  }
})

test('authored edge examples are exactly six inputs and produce the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(answerFor(edgeExamples.single), -7)
  assert.equal(answerFor(edgeExamples.zeroWins), 0)
  assert.equal(answerFor(edgeExamples.onlyNegative), -4)
  assert.equal(answerFor(edgeExamples.positiveTie), 8)
  assert.equal(answerFor(edgeExamples.onlyPositive), 5)
  assert.equal(answerFor(edgeExamples.extremes), -99)
})
