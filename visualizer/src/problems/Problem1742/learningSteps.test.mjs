import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { edgeExamples, outcome, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenesOf = id => stage(id).scenes
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('edgeExamples holds at most six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every requirement edge case has its own scene, and each scene yields a beat', () => {
  const scenes = scenesOf('requirements')
  const edgeScenes = scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(scenes.length >= 8)
  assert.equal(edgeScenes.length, storyEdgeCount(), 'one scene per listed edge case')
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.shared) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

function storyEdgeCount() {
  return JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases.length
}

test('implementation beats come from frames with the matching phase', () => {
  const current = run(edgeExamples.shared)
  for (const scene of scenesOf('implementation')) {
    const beats = getLearningSteps({ scene, run: current })
    const expected = current.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i], scene.id)
      assert.equal(beat.step.phase, scene.id)
    })
  }
  assert.deepEqual(scenesOf('implementation').map(s => s.id), ['box', 'count', 'done'])
})

test('implementation scenes need a run to produce beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'box', title: 'Box' } }), [])
})

test('edge examples produce the answers the scenes describe', () => {
  assert.equal(outcome(edgeExamples.one).result, 1)
  assert.equal(outcome(edgeExamples.singleDigits).result, 1)
  assert.equal(outcome(edgeExamples.shared).result, 2)
  assert.equal(outcome(edgeExamples.shared).counts[2], 2)
  assert.equal(outcome(edgeExamples.hundred).result, 2)
  assert.equal(outcome(edgeExamples.hundred).counts[2], 2)
  assert.equal(outcome(edgeExamples.ties).result, 2)
  assert.equal(outcome(edgeExamples.ties).counts[9], 2)
  assert.equal(outcome(edgeExamples.ties).counts[10], 2)
  assert.equal(outcome(edgeExamples.cap).result, 1)
  assert.equal(outcome(edgeExamples.cap).counts[2], 1)
})

test('reversed limits are rejected, as the edge scene says', () => {
  assert.throws(() => parseInput('{"lowLimit":5,"highLimit":4}'))
})

test('authored visualizer examples produce the answers their labels promise', () => {
  const expected = { 'One ball': 1, 'Single digits': 1, 'Shared box': 2, 'Hundred boundary': 2, 'Ties for the largest box': 2 }
  for (const example of examples) {
    if (!(example.label in expected)) continue
    assert.equal(buildTrace(parseInput(example.input)).result, expected[example.label], example.label)
  }
})
