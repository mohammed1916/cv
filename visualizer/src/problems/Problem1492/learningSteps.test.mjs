import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps, textFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
// n = 18, k = 4 visits every phase: a start, a skipped candidate (4 and 5), counted factors, and a done frame.
const sample = buildTrace({ n: 18, k: 4 })
const IMPLEMENTATION = new Set(['impl-start', 'impl-scan', 'impl-count', 'impl-done'])

test('every requirement edge case has its own scene with a fixed example', () => {
  const requirements = stage('requirements').scenes.map(s => s.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(requirements.length >= 8, `requirement scenes: ${requirements.length}`)
  assert.equal(edges.length, requirements.length)
  assert.equal(new Set(edges).size, edges.length)
  for (const id of edges) assert.ok(edgeExamples[id] !== undefined, id)
  assert.deepEqual(Object.keys(edgeExamples).sort(), [...edges].sort())
})

test('each edge example gives the answer its scene states', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    const trace = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(trace.result, edgeAnswers[id], id)
    const beat = getLearningSteps({ scene: { id, title: id }, run: sample })[0]
    assert.ok(beat.narration.split(/[^\w-]+/).includes(String(edgeAnswers[id])), id)
  }
})

test('stage order and counts match the contract', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.equal(new Set(scenes.map(s => s.id)).size, scenes.length)
})

test('every scene has a title and yields at least one beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    assert.ok(scene.title, scene.id)
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('text scenes narrate two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || IMPLEMENTATION.has(scene.id)) continue
    for (const beat of getLearningSteps({ scene, run: sample })) {
      const sentences = beat.narration.match(/[.!?](\s|$)/g) ?? []
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length}`)
    }
  }
})

test('implementation beats come from the matching trace phases', () => {
  const expected = { 'impl-start': 'start', 'impl-scan': 'scan', 'impl-count': 'count', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
    assert.equal(beats.length, sample.frames.filter(f => f.phase === phase).length, id)
  }
})

test('implementation beats cover every frame exactly once', () => {
  const total = Object.keys({ 'impl-start': 1, 'impl-scan': 1, 'impl-count': 1, 'impl-done': 1 })
    .reduce((sum, id) => sum + getLearningSteps({ scene: { id, title: id }, run: sample }).length, 0)
  assert.equal(total, sample.frames.length)
})

test('the problem and intuition text is present', () => {
  assert.ok(textFor('problem-input').length >= 2)
  assert.ok(textFor('why-stop-early').length >= 2)
})
