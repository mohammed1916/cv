import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = words => ({ input: { words }, ...buildTrace({ words }) })
const current = run(['aa', 'aa', 'bb', 'ab', 'ba', 'cd'])

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge-case scene is present in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-single-word', 'edge-unmatched', 'edge-mirror-pair', 'edge-limited-mirror', 'edge-lone-center', 'edge-two-odd-symmetric', 'edge-repeated-symmetric', 'edge-empty-input']) {
    assert.ok(ids.includes(id), id)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge examples produce the answers their scenes describe', () => {
  for (const [name, example] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace({ words: example.words }).result, example.result, name)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phases = stage('implementation').scenes
  for (const scene of phases) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.id, scene.id)
    }
  }
  assert.ok(getLearningSteps({ scene: { id: 'pair', title: 'Pair' }, run: current }).some(beat => beat.step))
  assert.ok(getLearningSteps({ scene: { id: 'double', title: 'Double' }, run: current }).some(beat => beat.step))
})

test('walkthrough is sourced from the algorithm trace', () => {
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
