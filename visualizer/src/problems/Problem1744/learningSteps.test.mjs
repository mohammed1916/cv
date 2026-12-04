import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const current = { candies: [4, 2, 6], queries: [[0, 3, 2], [2, 1, 3], [1, 0, 2]] }

test('storyGuide has the required stages and counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), ['prefix', 'window', 'pace', 'done'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge case has its own scene that yields a beat', () => {
  const edgeScenes = stage('requirements').scenes.filter(s => s.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, Object.keys(edgeExamples).length)
  for (const scene of edgeScenes) {
    assert.ok(edgeExamples[scene.id], scene.id)
    const beats = getLearningSteps({ scene, run: run(current) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-implementation scene yields narrated beats with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    if (['prefix', 'window', 'pace', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: run(current) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const trace = run(current)
  for (const id of ['prefix', 'window', 'pace', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: trace })
    const expected = trace.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, id)
    })
  }
})

test('edge examples produce the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [id, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(input).result[0], edgeAnswers[id], id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beats[0].narration.endsWith(`The answer is ${edgeAnswers[id] ? 'true' : 'false'}.`), id)
  }
})
