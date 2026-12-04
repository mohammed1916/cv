import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, edgeExamples, getLearningSteps, TEXT } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentenceCount = text => (text.match(/[.!?](\s|$)/g) || []).length

test('every requirement edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const edge of EDGE_CASES) assert.ok(ids.includes(edge.id), edge.id)
  assert.ok(EDGE_CASES.length >= 8)
  assert.equal(new Set(EDGE_CASES.map(e => e.id)).size, EDGE_CASES.length)
})

test('stage counts meet the brief', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every scene has a short id and a title', () => {
  for (const scene of scenes) {
    assert.match(scene.id, /^[a-z-]+$/)
    assert.ok(scene.title, scene.id)
  }
})

test('every text scene yields a narrated beat of 2 to 4 sentences', () => {
  const current = run({ first: 'adz', second: 'bcx' })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('impl-')) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.narration && beat.title, scene.id)
      const n = sentenceCount(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phases', () => {
  const inputs = [{ first: 'adz', second: 'bcx' }, { first: 'aabb', second: 'aabc' }, { first: 'c', second: 'a' }]
  const expected = { 'impl-start': 'start', 'impl-sort': 'sort', 'impl-compare': 'compare', 'impl-fail': 'fail', 'impl-done': 'done' }
  const seen = new Map()
  for (const input of inputs) {
    const current = run(input)
    for (const [id, phase] of Object.entries(expected)) {
      const beats = getLearningSteps({ scene: { id, title: id }, run: current })
      assert.ok(beats.length >= 1, id)
      for (const beat of beats) {
        if (beat.step) assert.equal(beat.step.phase, phase, id)
      }
      if (beats.some(beat => beat.step)) seen.set(id, true)
    }
  }
  for (const id of Object.keys(expected)) assert.ok(seen.get(id), `${id} has a real frame for some input`)
})

test('edge scenes state the answer the solver gives for their fixed input', () => {
  for (const edge of EDGE_CASES) {
    const trace = buildTrace(edgeExamples[edge.id])
    assert.equal(trace.result, edge.answer, edge.id)
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: undefined })
    assert.ok(beat.narration.includes(`The answer is ${edge.answer}.`), edge.id)
  }
})

test('the sample answers hold for the edge inputs', () => {
  assert.equal(buildTrace(edgeExamples['edge-crossing']).result, false)
  assert.equal(buildTrace(edgeExamples['edge-repeated-top']).result, false)
  assert.equal(buildTrace(edgeExamples['edge-identical']).result, true)
})

test('text scenes exist for the problem, intuition and alternatives stages', () => {
  for (const id of ['input-output', 'expected-answer', 'sorted-pairing', 'position-test', 'either-direction', 'brute-force', 'counting-letters', 'sort-and-compare', 'choose-sort']) {
    assert.ok(TEXT[id], id)
  }
})
