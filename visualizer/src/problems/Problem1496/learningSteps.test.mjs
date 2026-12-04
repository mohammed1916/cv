import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, EXAMPLES, getLearningSteps } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const guided = guide.guidedTutorial
const sceneIds = stage => stage.scenes.map(s => s.id)
const byId = Object.fromEntries(guided.stages.flatMap(stage => (stage.scenes ?? []).map(scene => [scene.id, { ...scene, stage: stage.id }])))

test('guide stages are in the required order', () => {
  assert.deepEqual(guided.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guided.stages.at(-1).source, 'algorithm-trace')
})

test('every scene in the guide has a short id and title', () => {
  for (const scene of Object.values(byId)) {
    assert.ok(scene.id && scene.title, scene.id)
    assert.ok(scene.id.length <= 32, scene.id)
  }
})

test('stage minimums: requirements 8, intuition 3, alternatives 3, selection 1', () => {
  const count = id => guided.stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.deepEqual(sceneIds(guided.stages.find(s => s.id === 'requirements')), EDGE_CASES.map(e => e.id))
})

test('every requirement edge scene exists in the guide and in the module', () => {
  for (const edge of EDGE_CASES) {
    assert.equal(byId[edge.id]?.stage, 'requirements', edge.id)
  }
  assert.equal(new Set(EDGE_CASES.map(e => e.id)).size, EDGE_CASES.length)
})

test('every guide scene yields at least one beat', () => {
  const trace = buildTrace({ path: 'NNEESSWW' })
  for (const scene of Object.values(byId)) {
    const beats = getLearningSteps({ scene, run: trace })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
  }
})

test('text scenes narrate in two to four sentences', () => {
  const trace = buildTrace({ path: 'NNEESSWW' })
  for (const scene of Object.values(byId)) {
    if (scene.stage === 'walkthrough' || scene.stage === 'implementation') continue
    for (const beat of getLearningSteps({ scene, run: trace })) {
      const sentences = beat.narration.match(/[^.!?]+[.!?]/g) ?? []
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length}`)
    }
  }
})

test('implementation beats come from the matching frame phase', () => {
  const trace = buildTrace({ path: 'NNEESSWW' })
  const phaseOf = { 'impl-start': 'start', 'impl-step': 'step', 'impl-revisit': 'revisit', 'impl-fresh': 'fresh', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: byId[id], run: trace })
    const expected = trace.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('an implementation scene with no matching frame still gives a beat', () => {
  const noRevisit = buildTrace({ path: 'NNEE' })
  const beats = getLearningSteps({ scene: byId['impl-revisit'], run: noRevisit })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge scenes state the answer the solver returns', () => {
  for (const edge of EDGE_CASES) {
    const trace = buildTrace(parseInput(JSON.stringify({ path: edge.path })))
    assert.equal(trace.result, edge.answer, edge.id)
    const [beat] = getLearningSteps({ scene: byId[edge.id] })
    assert.ok(beat.narration.endsWith(`The answer is ${edge.answer}.`), edge.id)
  }
})

test('edge example paths stay within the visualization limit', () => {
  for (const edge of EDGE_CASES) assert.ok(edge.path.length >= 1 && edge.path.length <= 60, edge.id)
})

test('examples are unique, parse, and number at most six', () => {
  assert.ok(EXAMPLES.length >= 1 && EXAMPLES.length <= 6)
  assert.equal(new Set(EXAMPLES.map(e => e.input)).size, EXAMPLES.length)
  for (const example of EXAMPLES) assert.doesNotThrow(() => parseInput(example.input))
})
