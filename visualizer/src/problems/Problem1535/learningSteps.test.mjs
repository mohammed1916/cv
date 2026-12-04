import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, edgeExamples, sentenceCount, PHASE_IDS } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const scenes = guide.guidedTutorial.stages.flatMap(stage => stage.scenes ?? [])
const sampleRun = buildTrace({ arr: [1, 4, 2, 3], k: 2 })

test('every guided scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: sampleRun })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    for (const beat of beats) {
      const n = sentenceCount(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('every scene also yields a beat on each edge input', () => {
  for (const scene of scenes) {
    for (const input of Object.values(edgeExamples)) {
      assert.ok(getLearningSteps({ scene, run: buildTrace(input) }).length >= 1, scene.id)
    }
  }
})

test('edge scenes exist in the requirements stage and have authored inputs', () => {
  const requirements = guide.guidedTutorial.stages.find(s => s.id === 'requirements').scenes.map(s => s.id)
  assert.ok(requirements.length >= 8)
  for (const id of Object.keys(edgeExamples)) {
    assert.ok(requirements.includes(id) || scenes.some(s => s.id === id), `${id} is not a scene`)
  }
  const inputs = Object.values(edgeExamples).map(i => JSON.stringify(i))
  assert.equal(new Set(inputs).size, inputs.length, 'edge inputs must be distinct')
})

test('implementation beats filter the frames of their own phase', () => {
  for (const id of PHASE_IDS) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sampleRun })
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, id)
    }
  }
  assert.equal(getLearningSteps({ scene: { id: 'replace', title: 'r' }, run: sampleRun }).length, 1)
  assert.equal(getLearningSteps({ scene: { id: 'stay', title: 's' }, run: sampleRun }).length, 1)
})

test('implementation scenes are one per trace phase in the guide', () => {
  const impl = guide.guidedTutorial.stages.find(s => s.id === 'implementation').scenes.map(s => s.id)
  assert.deepEqual(impl, PHASE_IDS)
})

test('edge examples are small and never empty', () => {
  for (const input of Object.values(edgeExamples)) {
    assert.ok(input.arr.length >= 2 && input.arr.length <= 12)
    assert.ok(input.k >= 1 && input.k <= 10)
  }
})
