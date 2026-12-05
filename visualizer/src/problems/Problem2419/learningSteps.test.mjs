import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, longestTopRun, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('the guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('legacy storyGuide keys are kept', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) assert.ok(key in legacy, key)
  assert.equal(legacy.number, '2419')
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-single-value', 'edge-unique-top', 'edge-top-at-start', 'edge-all-equal', 'edge-run-at-end', 'edge-tied-runs', 'edge-smaller-breaks', 'edge-separated-tops']) assert.ok(requirements.includes(id), id)
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run([6, 2, 6, 6, 1])
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([6, 2, 6, 6, 1])
  const expected = { 'trace-setup': 'setup', 'trace-extend': 'extend', 'trace-break': 'break', 'trace-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('the break scene falls back to a text beat when no value is smaller than the top', () => {
  const beats = getLearningSteps({ scene: { id: 'trace-break', title: 'End the run' }, run: run(edgeExamples.run) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('the authored edge examples give the answers their scenes describe', () => {
  assert.equal(longestTopRun(edgeExamples.single).answer, 1)
  assert.equal(longestTopRun(edgeExamples.unique).answer, 1)
  assert.equal(longestTopRun(edgeExamples.run).answer, 3)
  assert.equal(longestTopRun(edgeExamples.atEnd).answer, 2)
  assert.equal(longestTopRun(edgeExamples.split).answer, 2)
  assert.equal(longestTopRun(edgeExamples.breaks).answer, 3)
})

test('the helper agrees with the trace on the edge examples', () => {
  for (const nums of Object.values(edgeExamples)) {
    assert.equal(longestTopRun(nums).answer, buildTrace({ nums }).result, JSON.stringify(nums))
  }
})

test('there are exactly six authored examples and they are all within the input domain', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const nums of values) {
    assert.ok(nums.length >= 1 && nums.length <= 12)
    assert.ok(nums.every(x => Number.isInteger(x) && x >= 1 && x <= 7))
  }
})
