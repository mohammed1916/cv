import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, decodeText } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const sample = buildTrace('x &amp;lt; &gt;')

test('every requirement edge case has its own scene with a fixed example', () => {
  const requirements = stage('requirements').scenes.map(s => s.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(requirements.length >= 8, `requirement scenes: ${requirements.length}`)
  for (const id of edges) {
    if (id === 'edge-empty') continue
    assert.ok(edgeExamples[id] !== undefined, id)
  }
  assert.ok(requirements.includes('edge-empty'))
  assert.equal(new Set(edges).size, edges.length)
})

test('stage order and counts match the contract', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields at least one beat with a title and narration', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('text scenes narrate two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('read-') || ['check-position', 'emit-and-skip', 'return-output'].includes(scene.id)) continue
    for (const beat of getLearningSteps({ scene, run: sample })) {
      const sentences = beat.narration.match(/[.!?](\s|$)/g) ?? []
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length}`)
    }
  }
})

test('implementation beats come from the matching trace phases', () => {
  const expected = { 'read-once': 'start', 'check-position': 'inspect', 'emit-and-skip': 'update', 'return-output': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
    assert.equal(beats.length, sample.frames.filter(f => f.phase === phase).length, id)
  }
})

test('edge examples decode to the answers their scenes state', () => {
  const expected = {
    'edge-minimal-text': 'a',
    'edge-whole-entity': '>',
    'edge-repeated-entities': '&&',
    'edge-decoded-ampersand': '&lt;',
    'edge-unknown-entity': 'cost &cent; 5',
    'edge-adjacent-ampersand': "&'",
    'edge-trailing-ampersand': 'fish &',
    'edge-missing-semicolon': '&amp',
    'edge-case-sensitive': '&AMP;',
    'edge-length-limit': '<'.repeat(25),
  }
  for (const [id, answer] of Object.entries(expected)) {
    assert.equal(decodeText(edgeExamples[id]), answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id } })
    assert.ok(beat.narration.includes(answer.length > 24 ? `${answer.length} characters` : JSON.stringify(answer)), id)
  }
})

test('the empty edge case is rejected by the parser', () => {
  assert.throws(() => parseInput(''))
  assert.equal(parseInput('a'), 'a')
})
