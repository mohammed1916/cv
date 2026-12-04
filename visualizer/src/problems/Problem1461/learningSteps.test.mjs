import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, getLearningSteps, edgeExample } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const sampleRun = buildTrace({ s: '1101001', k: 2 })

test('guide lists the stages in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene has a short id and title, and ids are unique', () => {
  const ids = guide.stages.flatMap(s => (s.scenes ?? []).map(scene => scene.id))
  assert.equal(new Set(ids).size, ids.length)
  for (const s of guide.stages) for (const scene of s.scenes ?? []) {
    assert.ok(scene.id && scene.title, `${s.id} scene needs id and title`)
  }
})

test('requirements stage has at least 8 scenes and covers every edge case once', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  assert.deepEqual(ids, EDGE_CASES.map(e => e.id))
})

test('intuition, alternatives and selection meet their minimum scene counts', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  const alternatives = stage('alternatives').scenes.map(s => s.id)
  assert.ok(alternatives.includes('brute-force-codes'))
})

test('implementation scenes cover each trace phase once', () => {
  const ids = stage('implementation').scenes.map(s => s.id)
  assert.deepEqual(ids, ['impl-start', 'impl-inspect', 'impl-update', 'impl-done'])
})

test('each edge example gives the answer its scene states', () => {
  for (const edge of EDGE_CASES) {
    const { result, frames } = buildTrace({ s: edge.s, k: edge.k })
    assert.equal(result, edge.answer, edge.id)
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: sampleRun })
    assert.ok(beat.narration.includes(String(edge.answer)), `${edge.id} narration names ${edge.answer}`)
    assert.equal(beat.example.result, edge.answer, edge.id)
    if (edge.stopsAt !== undefined) assert.equal(frames.at(-1).snapshot.start, edge.stopsAt, edge.id)
  }
})

test('the maximum-k scene uses 289 windows and 4096 codes as it states', () => {
  const edge = EDGE_CASES.find(e => e.id === 'maximum-k')
  const example = edgeExample(edge)
  assert.equal(example.windows, 289)
  assert.equal(example.needed, 4096)
  assert.ok(edge.narration.includes('289') && edge.narration.includes('4096'))
})

test('every scene yields at least one beat', () => {
  for (const s of guide.stages) {
    if (s.source) continue
    for (const scene of s.scenes) {
      const beats = getLearningSteps({ scene, run: sampleRun })
      assert.ok(beats.length >= 1, `${scene.id} has no beats`)
    }
  }
})

test('text scenes narrate in two to four sentences', () => {
  for (const s of guide.stages) {
    if (s.id === 'implementation' || s.source) continue
    for (const scene of s.scenes) {
      for (const beat of getLearningSteps({ scene, run: sampleRun })) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const phaseOf = { 'impl-start': 'start', 'impl-inspect': 'inspect', 'impl-update': 'update', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sampleRun })
    const expected = sampleRun.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i], id))
    assert.ok(beats.every(beat => beat.step.phase === phase))
  }
})

test('implementation scenes draw nothing for a missing run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-start', title: 'x' }, run: null }), [])
})
