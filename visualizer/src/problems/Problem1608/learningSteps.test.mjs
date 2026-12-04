import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run([1, 9, 2, 0, 5, 5])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
})

test('stage counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 6)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields at least one beat, and text scenes use 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
    if (stage('implementation').scenes.includes(scene)) continue
    for (const beat of beats) {
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'impl-start': 'start', 'impl-candidate': 'candidate', 'impl-count': 'count', 'impl-match': 'match', 'impl-miss': 'miss', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    if (beats[0].step === undefined) continue
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  const candidates = getLearningSteps({ scene: { id: 'impl-candidate', title: 'x' }, run: current })
  assert.equal(candidates.length, current.frames.filter(f => f.phase === 'candidate').length)
})

test('a run with no match gives a fallback beat for the match scene', () => {
  const miss = run([0, 0, 0, 0, 0])
  const beats = getLearningSteps({ scene: { id: 'impl-match', title: 'Match' }, run: miss })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples produce the answers their scenes state', () => {
  const expected = { 'edge-single-entry': 1, 'edge-all-zeros': -1, 'edge-large-values': 3, 'edge-count-jumps': 5, 'edge-no-answer': -1 }
  for (const [id, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(input).result, expected[id], id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beat.narration.endsWith(`the answer is ${expected[id]}.`), id)
  }
})

test('edge examples are unique and within the input limits', () => {
  const keys = Object.values(edgeExamples).map(input => JSON.stringify(input))
  assert.equal(new Set(keys).size, keys.length)
  for (const input of Object.values(edgeExamples)) {
    assert.ok(input.length >= 1 && input.length <= 20)
    assert.ok(input.every(v => Number.isInteger(v) && v >= 0 && v <= 1000))
  }
})
