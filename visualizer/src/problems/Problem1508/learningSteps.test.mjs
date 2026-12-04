import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_INPUTS, SCENE_TEXT, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = Object.fromEntries(guide.stages.map(stage => [stage.id, stage]))
const implementationIds = new Set(stages.implementation.scenes.map(scene => scene.id))
const sample = buildTrace({ nums: [5, 9, 2], left: 2, right: 4 })
const sentences = text => text.split(/[.!?](?:\s|$)/).map(s => s.trim()).filter(Boolean).length

test('stages come in the required order', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.walkthrough.source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  assert.ok(stages.requirements.scenes.length >= 8)
  assert.ok(stages.intuition.scenes.length >= 3)
  assert.ok(stages.alternatives.scenes.length >= 3)
  assert.equal(stages.selection.scenes.length, 1)
  assert.equal(stages.implementation.scenes.length, 5)
})

test('every requirement edge scene exists, has a fixed input, and states the solver answer', () => {
  for (const scene of stages.requirements.scenes) {
    const edge = EDGE_INPUTS[scene.id]
    assert.ok(edge, `missing edge input for ${scene.id}`)
    assert.equal(buildTrace(parseInput(JSON.stringify({ nums: edge.nums, left: edge.left, right: edge.right }))).result, edge.answer, scene.id)
    assert.ok(SCENE_TEXT[scene.id].includes(String(edge.answer)), `${scene.id} text does not state ${edge.answer}`)
  }
})

test('every scene yields at least one beat, and text scenes narrate 2 to 4 sentences', () => {
  for (const stage of guide.stages) {
    for (const scene of stage.scenes ?? []) {
      const beats = getLearningSteps({ scene, run: sample })
      assert.ok(beats.length >= 1, scene.id)
      if (!implementationIds.has(scene.id)) {
        for (const beat of beats) {
          const n = sentences(beat.narration)
          assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
        }
      }
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'setup-list': 'setup', 'generate-sums': 'generate', 'sort-sums': 'sort', 'pick-range': 'pick', 'finish-answer': 'done' }
  for (const scene of stages.implementation.scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    const frames = sample.frames.filter(frame => frame.phase === expected[scene.id])
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i])
      assert.equal(beat.step.phase, expected[scene.id])
    })
  }
})

test('implementation scenes yield no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: stages.implementation.scenes[0], run: null }), [])
})

test('workspace example inputs are valid, distinct and at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']+)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.doesNotThrow(() => parseInput(input), input)
})
