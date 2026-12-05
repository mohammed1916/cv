import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeSceneExample, matchingSpans, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/[.!?]+(?:\s|$)/).filter(part => part.trim() !== '').length

test('the guide has every stage in order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of Object.keys(edgeSceneExample)) assert.ok(edges.includes(id), id)
  assert.ok(edges.includes('edge-empty-input'))
})

test('the authored examples are valid inputs and cover the stated edge behaviour', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const input of Object.values(edgeExamples)) assert.deepEqual(parseInput(JSON.stringify(input)), input)
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.unitRun).result, 6)
  assert.equal(buildTrace(edgeExamples.singletonTarget).result, 5)
  assert.equal(buildTrace(edgeExamples.buildUp).result, 4)
  assert.equal(buildTrace(edgeExamples.blocker).result, 2)
  assert.equal(buildTrace(edgeExamples.noMatch).result, 0)
})

test('the independent spans agree with the trace count on the examples and on random inputs', () => {
  for (const input of Object.values(edgeExamples)) assert.equal(matchingSpans(input).length, buildTrace(input).result)
  let seed = 2471
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  for (let t = 0; t < 100; t++) {
    const nums = Array.from({ length: 1 + rnd(8) }, () => 1 + rnd(12))
    const k = 1 + rnd(24)
    assert.equal(matchingSpans({ nums, k }).length, buildTrace({ nums, k }).result, JSON.stringify({ nums, k }))
  }
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.singletonTarget)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || stage('implementation').scenes.includes(scene)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run(edgeExamples.blocker)
  const expected = { 'extend-lcm': 'grow', 'count-hit': 'hit', 'stop-at-blocker': 'stop', 'return-count': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, id)
    }
  }
  assert.ok(getLearningSteps({ scene: { id: 'count-hit', title: 'x' }, run: current }).every(beat => beat.step))
})

test('a scene whose trace phase never occurs falls back to a text beat', () => {
  const beats = getLearningSteps({ scene: { id: 'extend-lcm', title: 'Extend' }, run: run(edgeExamples.blocker) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('implementation scenes return no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'count-hit', title: 'x' }, run: null }), [])
})
