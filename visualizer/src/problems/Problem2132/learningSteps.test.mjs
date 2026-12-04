import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = input => ({ input, ...buildTrace(input) })
const sample = run(edgeExamples.strip)

test('the requirements stage has a rule scene and one scene for each of the 8 edge cases', () => {
  const scenes = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(scenes.length, 9)
  assert.equal(scenes[0], 'stamp-rule')
  for (const id of Object.keys(edgeScenes)) assert.ok(scenes.includes(id), id)
  assert.equal(Object.keys(edgeScenes).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [id, { input, result }] of Object.entries(edgeScenes)) {
    assert.equal(buildTrace(input).result, result, id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const expected = {
    'prefix-counts': 'prefix',
    'place-stamps': 'place',
    'check-coverage': 'cover',
    'return-result': 'done',
  }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === expected[scene.id]), scene.id)
  }
})

test('implementation scenes fall back to a text beat without a run', () => {
  const beats = getLearningSteps({ scene: stage('implementation').scenes[0], run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})

test('the walkthrough stage is driven by the algorithm trace', () => {
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
