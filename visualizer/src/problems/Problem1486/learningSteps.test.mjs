import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, EDGE_BY_ID, DEFAULT_INPUT, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stageById = id => stages.find(s => s.id === id)
const sentences = text => text.match(/[^.!?]+[.!?]/g) ?? []
const brute = (n, start) => Array.from({ length: n }, (_, i) => start + 2 * i).reduce((a, b) => a ^ b, 0)
const run = DEFAULT_INPUT && buildTrace(DEFAULT_INPUT)

test('stage order matches the required sequence', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stageById('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene exists in the guide and has an input', () => {
  const scenes = stageById('requirements').scenes.map(s => s.id)
  assert.ok(scenes.length >= 8)
  for (const edge of EDGE_CASES) {
    assert.ok(scenes.includes(edge.id), edge.id)
    assert.ok(EDGE_BY_ID[edge.id].input)
  }
  assert.equal(new Set(EDGE_CASES.map(e => e.input.n + ':' + e.input.start)).size, EDGE_CASES.length)
})

test('every scene in the guide yields at least one beat', () => {
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
    }
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const edge of EDGE_CASES) {
    const trace = buildTrace(edge.input)
    assert.equal(trace.result, edge.expected, edge.id)
    assert.equal(brute(edge.input.n, edge.input.start), edge.expected, edge.id)
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run })
    assert.ok(beat.narration.includes(`the answer is ${edge.expected}.`), edge.id)
  }
})

test('text scenes narrate in two to four sentences', () => {
  for (const stage of stages) {
    if (stage.id === 'implementation' || stage.id === 'walkthrough') continue
    for (const scene of stage.scenes ?? []) {
      for (const beat of getLearningSteps({ scene, run })) {
        const count = sentences(beat.narration).length
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('intuition, alternatives and selection have the required counts and include brute force', () => {
  assert.ok(stageById('intuition').scenes.length >= 3)
  assert.ok(stageById('alternatives').scenes.length >= 3)
  assert.equal(stageById('selection').scenes.length, 1)
  assert.ok(stageById('alternatives').scenes.some(s => s.id === 'alt-brute-prefix'))
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'impl-start': 'start', 'impl-value': 'value', 'impl-accumulate': 'accumulate', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k], id))
    for (const beat of beats) assert.equal(beat.step.phase, phase)
  }
})

test('the default input is accepted by the parser', () => {
  assert.deepEqual(parseInput(JSON.stringify(DEFAULT_INPUT)), DEFAULT_INPUT)
})
