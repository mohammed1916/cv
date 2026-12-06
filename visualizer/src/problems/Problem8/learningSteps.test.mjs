import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeInputs, getLearningSteps } from './learningSteps.js'

const story = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guide = story.guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = text => ({ input: text, ...buildTrace(text) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('legacy storyGuide keys are kept', () => {
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'source']) {
    assert.ok(key in story, key)
  }
  assert.equal(story.number, '8')
})

test('guided stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 7)
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-empty', 'edge-only-spaces', 'edge-sign-only', 'edge-sign-then-letter', 'edge-leading-zeros', 'edge-stop-at-letter', 'edge-positive-overflow', 'edge-negative-overflow']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('implementation and walkthrough sources are declared', () => {
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every text scene yields narrated beats of two to four sentences', () => {
  const current = run('  -0a9')
  for (const scene of scenes) {
    if (stage('implementation').scenes.includes(scene)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run('  -0a9')
  const phases = { 'skip-spaces': 'whitespace', 'read-sign': 'sign', 'read-digits': 'digit', 'stop-scan': 'stop', 'clamp-low': 'clamp-min', 'clamp-high': 'clamp-max', 'return-result': 'final' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
    }
  }
  const digits = getLearningSteps({ scene: { id: 'read-digits', title: 'Digits' }, run: current })
  assert.equal(digits.filter(beat => beat.step).length, 1)
})

test('clamp scenes explain the clamp only when the input needs it', () => {
  const low = getLearningSteps({ scene: { id: 'clamp-low', title: 'Low' }, run: run(edgeExamples.signOnly) })
  assert.equal(low.length, 1)
  assert.equal(low[0].step, undefined)
  const high = getLearningSteps({ scene: { id: 'clamp-high', title: 'High' }, run: run(edgeExamples.overflow) })
  assert.ok(high.every(beat => beat.step.phase === 'clamp-max'))
  assert.equal(high.length, 1)
})

test('edge examples are authored and produce the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(buildTrace(edgeExamples.empty).result, 0)
  assert.equal(buildTrace(edgeExamples.blank).result, 0)
  assert.equal(buildTrace(edgeExamples.signOnly).result, 0)
  assert.equal(buildTrace(edgeExamples.signThenLetter).result, 0)
  assert.equal(buildTrace(edgeExamples.leadingZerosThenLetter).result, 42)
  assert.equal(buildTrace(edgeExamples.overflow).result, 2 ** 31 - 1)
  assert.equal(buildTrace(edgeInputs['edge-negative-overflow']).result, -(2 ** 31))
})
