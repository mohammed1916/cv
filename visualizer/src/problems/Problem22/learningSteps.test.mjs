import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, edgeInputFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = n => ({ input: n, ...buildTrace(n) })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('the guide has the required stages in order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('intuition').scenes.length >= 3, true)
  assert.equal(stage('alternatives').scenes.length >= 3, true)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirements has one rule and eight edge-case scenes, each edge case with its own scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
  assert.ok(ids.includes('rule-balanced'))
})

test('implementation scenes cover each trace phase from the filtered trace', () => {
  const phases = new Set(buildTrace(3).frames.map(frame => frame.phase))
  const implementation = stage('implementation').scenes
  for (const scene of implementation) assert.equal(scene.source, 'algorithm-trace-filtered', scene.id)
  assert.deepEqual(new Set(implementation.map(scene => scene.phase)), phases)
})

test('edgeExamples holds six authored inputs, none of them the statement examples n = 1 or n = 3', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const value of values) {
    assert.ok(Number.isInteger(value) && value >= 1 && value <= 8, String(value))
    assert.notEqual(value, 1)
    assert.notEqual(value, 3)
  }
})

test('every scene yields 1 to 4 narrated sentences per beat for an authored input', () => {
  const current = run(4)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase only', () => {
  const current = run(3)
  for (const scene of stage('implementation').scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      if (beat.step) assert.equal(beat.step.phase, scene.phase, scene.id)
    }
  }
  const record = getLearningSteps({ scene: { id: 'record', title: 'Record', phase: 'record', source: 'algorithm-trace-filtered' }, run: current })
  assert.equal(record.length, 5)
  assert.ok(record.every(beat => beat.step.latest === beat.step.current))
})

test('edge-case scenes use authored inputs that produce the answers they describe', () => {
  for (const id of ['edge-smallest-choice', 'edge-no-leading-close', 'edge-open-limit', 'edge-close-never-leads', 'edge-full-length-stop', 'edge-no-duplicates', 'edge-catalan-count', 'edge-largest-n']) {
    assert.ok(Object.values(edgeExamples).includes(edgeInputFor(id)), id)
  }
  assert.deepEqual(buildTrace(2).result, ['(())', '()()'])
  assert.equal(buildTrace(edgeExamples.sevenPairs).result.length, 429)
  assert.equal(buildTrace(edgeExamples.largest).result.length, 1430)
})

test('a missing trace yields no implementation beats instead of throwing', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'init', phase: 'init', source: 'algorithm-trace-filtered' }, run: undefined }), [])
})
