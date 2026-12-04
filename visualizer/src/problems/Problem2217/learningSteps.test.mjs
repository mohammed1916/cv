import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => (text.match(/[.!?](\s|$)/g) ?? []).length

test('requirements stage has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'half-rule')
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('stage counts follow the completion contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('authored example inputs are valid and distinct', () => {
  const inputs = Object.values(edgeExamples)
  assert.equal(inputs.length, 6)
  const keys = new Set(inputs.map(input => JSON.stringify(input)))
  assert.equal(keys.size, 6)
  for (const input of inputs) assert.deepEqual(parseInput(JSON.stringify(input)), input)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace(edgeExamples.even).result, [11, 99, -1])
  assert.deepEqual(buildTrace(edgeExamples.odd).result, [101, 191, 545])
  assert.deepEqual(buildTrace(edgeExamples.oneDigit).result, [9, -1])
  assert.deepEqual(buildTrace(edgeExamples.fourDigit).result, [1001, 1991])
  assert.deepEqual(buildTrace(edgeExamples.overflow).result, [9999, -1])
  assert.deepEqual(buildTrace(edgeExamples.maxLength).result, [999999, -1])
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.odd)
  for (const scene of scenes) {
    if (scene.source) continue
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
  const current = run(edgeExamples.fourDigit)
  const impl = stage('implementation').scenes
  const expected = { 'impl-start': 'start', 'impl-query': 'query', 'impl-done': 'done' }
  for (const scene of impl) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step.phase === expected[scene.id]), scene.id)
    assert.ok(beats.every(beat => sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4), scene.id)
  }
  assert.equal(getLearningSteps({ scene: impl[1], run: current }).length, 2)
})

test('implementation scenes narrate nothing without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-query', title: 'Query' }, run: null }), [])
})
