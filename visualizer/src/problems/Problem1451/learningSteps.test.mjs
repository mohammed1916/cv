import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const solve = text => buildTrace(parseInput(text)).result
const run = buildTrace('Quiet rivers carry pebbles downhill')
const IMPLEMENTATION_PHASES = ['split', 'pick', 'compare', 'shift', 'insert', 'capitalize']

test('stage order matches the required tutorial sequence', () => {
  assert.deepEqual(guide.stages.map(s => s.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('stage counts meet the requirements', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), IMPLEMENTATION_PHASES)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene exists and states an answer the solver gives', () => {
  const requirementIds = stage('requirements').scenes.map(s => s.id)
  for (const id of requirementIds) {
    const edge = EDGE_CASES.find(e => e.id === id)
    assert.ok(edge, `missing edge scene ${id}`)
    assert.equal(solve(edge.input), edge.answer, id)
    assert.ok(edge.narration.includes(edge.stated), `${id} narration should state ${edge.stated}`)
  }
  assert.equal(EDGE_CASES.length, requirementIds.filter(id => id.startsWith('edge-')).length)
})

test('every scene yields at least one beat', () => {
  for (const s of guide.stages) {
    for (const scene of s.scenes ?? []) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beats`)
    }
  }
})

test('text beats are two to four sentences', () => {
  for (const s of guide.stages) {
    for (const scene of s.scenes ?? []) {
      for (const beat of getLearningSteps({ scene, run })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('implementation beats come from frames of the matching phase', () => {
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === scene.id)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
    beats.forEach(beat => assert.equal(beat.step.phase, scene.id))
  }
})

test('the trace has a frame for every implementation phase', () => {
  const phases = new Set(run.frames.map(f => f.phase))
  for (const id of IMPLEMENTATION_PHASES) assert.ok(phases.has(id), `no ${id} frame`)
})

test('edge inputs are valid and the largest one has 50 words', () => {
  for (const edge of EDGE_CASES) assert.doesNotThrow(() => parseInput(edge.input), edge.id)
  assert.equal(EDGE_CASES.find(e => e.id === 'edge-largest-input').input.split(' ').length, 50)
})

test('the example run ends with the result', () => {
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.result, 'Quiet carry rivers pebbles downhill')
})
