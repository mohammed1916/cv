import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, EXAMPLES, EDGE_EXAMPLES, TRACE_PHASES } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const sentences = text => (text.match(/[.!?](\s|$)/g) || []).length

const allScenes = stages.filter(s => s.scenes).flatMap(s => s.scenes.map(scene => ({ ...scene, stage: s.id })))

test('stage order and sources match the brief', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.id.replace('trace-', '')), TRACE_PHASES)
})

test('scene ids are unique and the legacy keys survive', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(guide.goal.length > 0, true)
  assert.ok(Array.isArray(guide.edgeCases))
})

test('every scene yields at least one beat of two to four sentences', () => {
  for (const example of EXAMPLES) {
    const run = buildTrace(parseInput(example.input))
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} on ${example.input}`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences: ${beat.narration}`)
      }
    }
  }
})

test('edge scenes exist, use authored inputs, and produce beats', () => {
  const requirementIds = new Set(stage('requirements').scenes.map(s => s.id))
  for (const edgeId of Object.keys(EDGE_EXAMPLES)) {
    assert.ok(requirementIds.has(edgeId), edgeId)
    const run = buildTrace(parseInput(EDGE_EXAMPLES[edgeId]))
    assert.ok(getLearningSteps({ scene: { id: edgeId, title: edgeId }, run }).length >= 1)
  }
})

test('edge scene answers match the solver', () => {
  const expected = { 'edge-no-groups': 0, 'edge-deep-chain': 4, 'edge-separate-groups': 1, 'edge-single-character': 0, 'edge-spacing-and-operators': 2 }
  for (const [id, answer] of Object.entries(expected)) {
    assert.equal(buildTrace(parseInput(EDGE_EXAMPLES[id])).result, answer, id)
  }
})

test('examples are at most six, unique, and every edge input is among them', () => {
  assert.ok(EXAMPLES.length <= 6)
  const inputs = EXAMPLES.map(e => e.input)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of Object.values(EDGE_EXAMPLES)) assert.ok(inputs.includes(input), input)
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace(parseInput('2*(3+(4-1)*(5))'))
  for (const phase of TRACE_PHASES) {
    const scene = { id: `trace-${phase}`, title: phase }
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === phase)
    if (expected.length) {
      assert.equal(beats.length, expected.length, phase)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
    } else {
      assert.equal(beats.length, 1, phase)
      assert.equal(beats[0].step, null)
    }
  }
  assert.equal(getLearningSteps({ scene: { id: 'trace-open', title: 'open' }, run: undefined }).length, 0)
})

test('the open phase narrates the deepest point and the peak', () => {
  const run = buildTrace(parseInput('(1+(2))'))
  const beats = getLearningSteps({ scene: { id: 'trace-open', title: 'open' }, run })
  assert.equal(beats.length, 2)
  assert.match(beats[1].narration, /best is 2/)
})
