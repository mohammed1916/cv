import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, EXAMPLE_INPUTS, PHASE_SCENES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sceneIds = scenes.map(scene => scene.id)
const runFor = input => buildTrace(input)

test('every authored scene id is unique', () => {
  assert.equal(new Set(sceneIds).size, sceneIds.length)
})

test('every non-trace scene yields at least one beat', () => {
  const run = runFor({ low: 10, high: 15 })
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length > 0, `${scene.id} has no beat`)
    for (const beat of beats) assert.ok(beat.narration.trim().length > 0, `${scene.id} empty narration`)
  }
})

test('stage counts meet the brief', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes?.length ?? 0
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), Object.keys(PHASE_SCENES).length)
})

test('edge scenes exist in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of Object.keys(EDGE_EXAMPLES)) assert.ok(requirements.includes(id), `${id} missing`)
  assert.ok(requirements.length >= 8)
})

test('example inputs are distinct, valid and at most six', () => {
  assert.ok(EXAMPLE_INPUTS.length <= 6)
  const keys = EXAMPLE_INPUTS.map(example => JSON.stringify(example.input))
  assert.equal(new Set(keys).size, keys.length)
  for (const { input } of EXAMPLE_INPUTS) assert.ok(Number.isInteger(input.low) && input.low <= input.high)
})

test('implementation beats filter the matching trace frames', () => {
  const run = runFor({ low: 10, high: 15 })
  for (const phase of Object.keys(PHASE_SCENES)) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})
