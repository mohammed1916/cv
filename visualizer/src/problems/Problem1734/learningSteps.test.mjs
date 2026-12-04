import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenesOf = id => stage(id).scenes
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('guide has the required stage counts', () => {
  assert.equal(scenesOf('problem').length, 2)
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene yields a narrated beat', () => {
  const run = buildTrace(edgeExamples.shortest)
  for (const scene of scenesOf('requirements')) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, scene.id)
  }
})

test('implementation beats come from frames of the matching phase', () => {
  const run = buildTrace(edgeExamples.largest)
  for (const scene of scenesOf('implementation')) {
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i], scene.id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, scene.id)
    })
  }
})

test('authored examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace(edgeExamples.shortest).result, [1, 3, 2])
  assert.deepEqual(buildTrace(edgeExamples.firstLargest).result, [3, 1, 2])
  assert.deepEqual(buildTrace(edgeExamples.zeroOdd).result, [1, 2, 3, 4, 5])
  assert.deepEqual(buildTrace(edgeExamples.descending).result, [5, 4, 3, 2, 1])
  const largest = buildTrace(edgeExamples.largest).result
  assert.equal(largest.length, 19)
  assert.deepEqual([...largest].sort((a, b) => a - b), Array.from({ length: 19 }, (_, i) => i + 1))
  assert.equal(largest[0], 19)
})

test('edge examples are valid for the parser and at most six', () => {
  const values = Object.values(edgeExamples)
  assert.ok(values.length <= 6)
  for (const encoded of values) assert.doesNotThrow(() => parseInput(JSON.stringify(encoded)))
})

test('invalid edge scenes are text-only and reject their inputs', () => {
  assert.throws(() => parseInput('[1,2,3]'))
  assert.throws(() => parseInput('[32,1]'))
  for (const id of ['edge-even-length', 'edge-value-range']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
  }
})
