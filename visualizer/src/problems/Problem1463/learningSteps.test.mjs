import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = Object.fromEntries(guide.stages.map(stage => [stage.id, stage]))
const sceneList = guide.stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ stage: stage.id, scene })))
const run = buildTrace({ grid: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.walkthrough.source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  assert.ok(stages.requirements.scenes.length >= 8)
  assert.ok(stages.intuition.scenes.length >= 3)
  assert.ok(stages.alternatives.scenes.length >= 3)
  assert.equal(stages.selection.scenes.length, 1)
  assert.equal(stages.implementation.scenes.length, 4)
})

test('every requirement edge scene exists with a fixed example', () => {
  const requirementIds = stages.requirements.scenes.map(scene => scene.id)
  assert.deepEqual(requirementIds.filter(id => id in EDGE_CASES).sort(), Object.keys(EDGE_CASES).sort())
})

test('every edge example gives the answer its scene states', () => {
  for (const [id, { grid, answer }] of Object.entries(EDGE_CASES)) {
    assert.equal(buildTrace({ grid }).result, answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(String(answer)), `${id} narration states ${answer}`)
  }
})

test('every scene yields at least one beat with 2 to 4 sentences of narration', () => {
  for (const { stage, scene } of sceneList) {
    if (stage === 'walkthrough') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation beats come from the matching frame phase', () => {
  const expected = { 'start-state': 'start', 'row-update': 'transition', 'best-finish': 'answer', 'return-total': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.frame, frames[i]))
  }
})

test('implementation with a single row falls back to a readable beat', () => {
  const single = buildTrace({ grid: [[4, 2]] })
  const [beat] = getLearningSteps({ scene: { id: 'row-update', title: 'Row update' }, run: single })
  assert.equal(beat.frame, null)
  assert.ok(beat.narration.length > 0)
})

test('the example inputs are valid, unique and at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const literal = [...source.matchAll(/input: '([^']+)'/g)].map(match => match[1])
  assert.ok(literal.length >= 1 && literal.length <= 6, `${literal.length} literal examples`)
  assert.equal(new Set(literal).size, literal.length)
  for (const input of literal) assert.doesNotThrow(() => parseInput(input), input)
})
