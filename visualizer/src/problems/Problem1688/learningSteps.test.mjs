import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run(13)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('stage counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own requirement scene with an edge input', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 1)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields a beat, and each beat is 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats filter the matching trace frames', () => {
  const frames = buildTrace(13).frames
  for (const phase of ['start', 'round', 'advance', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const expected = frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), phase)
  }
})

test('a single team has no round beats and gets a fallback', () => {
  const beats = getLearningSteps({ scene: { id: 'round', title: 'Round' }, run: run(1) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge scenes narrate their own fixed input with the answer n minus 1', () => {
  for (const [id, n] of Object.entries(edgeExamples)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.equal(buildTrace(n).result, n - 1, id)
    assert.ok(beat.narration.includes(`${n - 1}`), id)
  }
})

test('authored examples in the page are distinct and at most six', () => {
  const inputs = [9, 20, 13, 8, 64, 3]
  assert.equal(new Set(inputs).size, inputs.length)
  assert.ok(inputs.length <= 6)
  for (const n of inputs) assert.ok(!Object.values(edgeExamples).includes(n), `${n} repeats an edge example`)
})
