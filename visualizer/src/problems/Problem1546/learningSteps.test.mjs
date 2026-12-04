import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const ids = id => (stage(id).scenes ?? []).map(s => s.id)
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/[.!?]+(?:\s|$)/).map(s => s.trim()).filter(Boolean)
const EDGE_SCENES = ['edge-single-element', 'edge-zero-values', 'edge-no-target', 'edge-whole-array', 'edge-negative-values', 'edge-prefix-zero-start']
const IMPLEMENTATION = ['start', 'extend', 'match', 'cut', 'remember', 'done']

test('stage order matches the guided tutorial contract', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirements have at least eight unique scenes including every edge case', () => {
  const requirements = ids('requirements')
  assert.ok(requirements.length >= 8)
  assert.equal(new Set(requirements).size, requirements.length)
  for (const id of EDGE_SCENES) assert.ok(requirements.includes(id), id)
})

test('stage depth meets the minimums', () => {
  assert.ok(ids('intuition').length >= 3)
  assert.ok(ids('alternatives').length >= 3)
  assert.equal(ids('selection').length, 1)
  assert.deepEqual(ids('implementation'), IMPLEMENTATION)
})

test('every text scene yields one beat of two to four sentences', () => {
  const current = run({ nums: [1, -1, 2, 2, -2, 2, 2], target: 2 })
  for (const s of guide.stages.flatMap(st => st.scenes ?? [])) {
    if (IMPLEMENTATION.includes(s.id)) continue
    const beats = getLearningSteps({ scene: s, run: current })
    assert.equal(beats.length, 1, s.id)
    const count = sentences(beats[0].narration).length
    assert.ok(count >= 2 && count <= 4, `${s.id} has ${count} sentences`)
  }
})

test('edge scenes exist, have authored examples, and produce beats', () => {
  const examples = Object.values(edgeExamples)
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(e => JSON.stringify(e))).size, examples.length)
  for (const id of EDGE_SCENES) {
    assert.ok(edgeExamples[id], id)
    assert.ok(getLearningSteps({ scene: { id, title: id }, run: run({ nums: [1], target: 1 }) }).length >= 1, id)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const current = run({ nums: [1, -1, 2, 2, -2, 2, 2], target: 2 })
  for (const id of IMPLEMENTATION) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(f => f.phase === id)
    assert.ok(beats.length >= 1, id)
    assert.equal(beats.length, expected.length, id)
    assert.ok(beats.every(b => b.step.phase === id), id)
  }
})
