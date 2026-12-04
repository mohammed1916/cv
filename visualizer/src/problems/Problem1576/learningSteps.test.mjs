import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, phases } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const run = buildTrace('a?b??c')

// Every scene the guide lists, including the implementation scenes that need a run.
const allScenes = stages.flatMap(s => s.scenes ?? [])

// A sentence ends at . ! or ? followed by a capital, a quote, or the end. A ? mark inside text ("each ? can") does not end one.
function sentenceCount(text) {
  return (text.match(/[.!?](?=\s+[A-Z"]|\s*$)/g) ?? []).length
}

test('every scene yields at least one beat with narration', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `scene ${scene.id} has no beat`)
    for (const beat of beats) assert.ok(beat.narration.trim().length > 0, `scene ${scene.id} has empty narration`)
  }
})

test('each beat narration is two to four sentences', () => {
  for (const scene of allScenes) {
    for (const beat of getLearningSteps({ scene, run })) {
      const count = sentenceCount(beat.narration)
      assert.ok(count >= 2 && count <= 4, `scene ${scene.id} has ${count} sentences: ${beat.narration}`)
    }
  }
})

test('requirement stage has at least eight distinct scenes, including edge scenes', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
  for (const id of Object.keys(EDGE_EXAMPLES)) assert.ok(ids.includes(id), `edge scene ${id} exists`)
  assert.ok(ids.includes('edge-repeated-fixed'))
})

test('stage scene counts match the brief', () => {
  assert.ok(stage('problem').scenes.length >= 1)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, phases.length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('implementation beats filter the frames of their own phase', () => {
  for (const phase of phases) {
    const scene = { id: `impl-${phase.id}`, title: phase.label }
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === phase.id)
    assert.equal(beats.length, expected.length, `phase ${phase.id} beat count`)
    for (const beat of beats) assert.equal(beat.step.phase, phase.id)
  }
})

test('implementation scenes need a run and return nothing without one', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-scan', title: 'Scan' }, run: null }), [])
})

test('edge example inputs are valid, distinct and at most six', () => {
  const inputs = Object.values(EDGE_EXAMPLES)
  assert.ok(inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.doesNotThrow(() => parseInput(JSON.stringify(input)))
})

test('the repeated-fixed-letter edge is rejected by the parser', () => {
  assert.throws(() => parseInput(JSON.stringify('aa?')), /repeat/)
})
