import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = nums => ({ input: { nums, k: 3 }, ...buildTrace({ nums, k: 3 }) })
const current = { input: { nums: [5, 6, 8], k: 2 }, ...buildTrace({ nums: [5, 6, 8], k: 2 }) }

test('requirements stage has a rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'append-rule')
  const edge = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edge.length, 8)
  assert.equal(new Set(edge).size, 8)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('problem, intuition, alternatives and selection scenes each yield a narrated beat', () => {
  for (const id of ['problem', 'intuition', 'alternatives', 'selection']) {
    for (const scene of stage(id).scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.narration), scene.id)
    }
  }
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('selection').scenes[0].id, 'chosen-strategy')
})

test('edge examples are authored, at most six, and give the expected minimal sums', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const expected = { gapFill: 3, prefix: 9, repeated: 6, single: 6, split: 9, tail: 16 }
  for (const [name, answer] of Object.entries(expected)) {
    assert.equal(buildTrace(edgeExamples[name]).result, answer, name)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([2, 9, 4, 11])
  const phases = { 'impl-start': 'start', 'impl-gap': 'gap', 'impl-tail': 'tail', 'impl-done': 'done' }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phases[scene.id], scene.id)
    }
  }
  const gaps = getLearningSteps({ scene: { id: 'impl-gap', title: 'Gap' }, run: current })
  assert.ok(gaps.some(beat => beat.step), 'gap scene should draw a trace frame')
})

test('an implementation scene with no matching frame falls back to text', () => {
  const noGap = run([1, 2, 3])
  const beats = getLearningSteps({ scene: { id: 'impl-gap', title: 'Gap' }, run: noGap })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})

test('the walkthrough scene replays every trace frame', () => {
  const scene = stage('walkthrough').scenes[0]
  const beats = getLearningSteps({ scene, run: current })
  assert.equal(beats.length, current.frames.length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
