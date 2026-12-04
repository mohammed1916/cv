import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, simulate } from './learningSteps.js'

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const guide = JSON.parse(read('./storyGuide.json')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const ids = id => (stage(id).scenes ?? []).map(s => s.id)
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/[.!?]+(?:\s|$)/).map(s => s.trim()).filter(Boolean)

const EDGE_SCENES = ['edge-single-item', 'edge-last-value-first', 'edge-first-value-first', 'edge-front-repeat',
  'edge-shift-changes-later', 'edge-two-value-alternation', 'edge-back-each-time', 'edge-max-size']

test('stage order matches the guided tutorial contract', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every requirement edge case has its own scene', () => {
  const requirements = ids('requirements')
  assert.ok(requirements.length >= 8)
  for (const id of EDGE_SCENES) assert.ok(requirements.includes(id), id)
  assert.equal(new Set(requirements).size, requirements.length)
})

test('stage depth meets the minimums', () => {
  assert.ok(ids('intuition').length >= 3)
  assert.ok(ids('alternatives').length >= 3)
  assert.equal(ids('selection').length, 1)
  assert.deepEqual(ids('implementation'), ['init-list', 'find-position', 'move-front', 'return-answers'])
})

test('every text scene yields one beat of two to four full sentences', () => {
  const current = run({ m: 5, queries: [5, 4, 1, 4] })
  for (const s of guide.stages.flatMap(st => st.scenes ?? [])) {
    if (s.source === 'algorithm-trace' || ['init-list', 'find-position', 'move-front', 'return-answers'].includes(s.id)) continue
    const beats = getLearningSteps({ scene: s, run: current })
    assert.equal(beats.length, 1, s.id)
    const count = sentences(beats[0].narration).length
    assert.ok(count >= 2 && count <= 4, `${s.id} has ${count} sentences`)
  }
})

test('every scene yields at least one beat', () => {
  const current = run({ m: 5, queries: [5, 4, 1, 4] })
  for (const s of guide.stages.flatMap(st => st.scenes ?? [])) {
    if (s.source === 'algorithm-trace') continue
    assert.ok(getLearningSteps({ scene: s, run: current }).length >= 1, s.id)
  }
})

test('implementation beats come from the matching trace frame kinds', () => {
  const current = run({ m: 5, queries: [5, 4, 1, 4] })
  const beatsFor = id => getLearningSteps({ scene: { id, title: id }, run: current })
  const init = beatsFor('init-list')
  assert.equal(init.length, 1)
  assert.ok(init.every(b => b.step.kind === 'init'))
  const find = beatsFor('find-position')
  assert.equal(find.length, 4)
  assert.ok(find.every(b => b.step.kind === 'find'))
  const move = beatsFor('move-front')
  assert.equal(move.length, 4)
  assert.ok(move.every(b => b.step.kind === 'move'))
  const done = beatsFor('return-answers')
  assert.equal(done.length, 1)
  assert.equal(done[0].step.kind, 'done')
})

test('edge examples give the answers their scenes state', () => {
  for (const [key, example] of Object.entries(edgeExamples)) {
    assert.deepEqual(simulate(example).positions, example.answers, key)
  }
  assert.deepEqual(simulate(edgeExamples.frontRepeat).positions, [1, 0, 0])
  assert.deepEqual(simulate(edgeExamples.maxSize).positions, [11, 1])
})

test('authored examples are unique, valid and at most six', () => {
  const block = read('./index.jsx').split('examples: [')[1].split('\n  ],')[0]
  const inputs = [...block.matchAll(/input: '([^']+)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) {
    const parsed = JSON.parse(input)
    assert.ok(parsed.m >= 1 && parsed.m <= 12 && parsed.queries.every(q => q >= 1 && q <= parsed.m))
  }
})
