import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_INPUTS, EXAMPLES } from './learningSteps.js'
import { readFileSync } from 'node:fs'

const storyguide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))

const stages = storyguide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id)?.scenes ?? []
const runFor = input => buildTrace(input)
const SAMPLE = { arr: [5, 1, 3, 1, 3, 9, 1, 3, 2], m: 2, k: 2 }

test('every guided scene yields at least one narrated beat', () => {
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      for (const input of [SAMPLE, EDGE_INPUTS['insufficient-room'], EDGE_INPUTS['k-equals-one']]) {
        const beats = getLearningSteps({ scene, run: runFor(input) })
        assert.ok(beats.length >= 1, `${scene.id} has no beat`)
        assert.ok(beats.every(beat => beat.narration && beat.narration.trim().length > 0), `${scene.id} has empty narration`)
      }
    }
  }
})

test('requirement stage has at least 8 edge scenes, each with an edge input', () => {
  const requirements = scenesOf('requirements')
  assert.ok(requirements.length >= 8)
  for (const scene of requirements) {
    assert.ok(EDGE_INPUTS[scene.id], `${scene.id} has no edge input`)
  }
})

test('stage scene counts meet the brief', () => {
  assert.equal(scenesOf('intuition').length >= 3, true)
  assert.equal(scenesOf('alternatives').length >= 3, true)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 4)
})

test('implementation beats only use frames of their own phase', () => {
  for (const scene of scenesOf('implementation')) {
    for (const input of [SAMPLE, EDGE_INPUTS['exact-fit'], EDGE_INPUTS['insufficient-room']]) {
      const run = runFor(input)
      const beats = getLearningSteps({ scene, run })
      for (const beat of beats) {
        if (beat.step) assert.equal(beat.step.phase, scene.id)
      }
    }
  }
  const run = runFor(SAMPLE)
  const found = getLearningSteps({ scene: { id: 'found', title: 'Run complete' }, run })
  assert.equal(found.length, run.frames.filter(f => f.phase === 'found').length)
})

test('examples are unique, at most six, and valid for the parser', () => {
  assert.ok(EXAMPLES.length <= 6)
  const inputs = EXAMPLES.map(example => example.input)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const example of EXAMPLES) {
    const input = JSON.parse(example.input)
    assert.ok(Array.isArray(input.arr))
  }
})

test('edge expectations hold', () => {
  assert.equal(runFor(EDGE_INPUTS['insufficient-room']).result, false)
  assert.equal(runFor(EDGE_INPUTS['one-mismatch-breaks-run']).result, false)
  assert.equal(runFor(EDGE_INPUTS['pattern-must-be-contiguous']).result, false)
  assert.equal(runFor(EDGE_INPUTS['exact-fit']).result, true)
  assert.equal(runFor(EDGE_INPUTS['k-equals-one']).result, true)
})
