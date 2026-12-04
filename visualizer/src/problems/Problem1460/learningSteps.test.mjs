import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, SCENE_TEXT, IMPLEMENTATION, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = id => stages.flatMap(s => s.scenes ?? []).find(s => s.id === id)
const stageScenes = id => stages.find(s => s.id === id).scenes
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const sampleRun = (input) => buildTrace(input)

test('guided stages appear in the required order', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('requirements has at least eight distinct edge scenes, each with a fixed input', () => {
  const edge = stageScenes('requirements')
  assert.ok(edge.length >= 8, `found ${edge.length}`)
  assert.equal(new Set(edge.map(s => s.id)).size, edge.length)
  for (const scene of edge) assert.ok(EDGE_CASES[scene.id], `${scene.id} has no fixed input`)
})

test('every edge scene in the guide exists in the scene table and states its answer', () => {
  for (const scene of stageScenes('requirements')) {
    const { answer, input } = EDGE_CASES[scene.id]
    assert.equal(buildTrace(input).result, answer, `${scene.id} answer`)
    assert.ok(SCENE_TEXT[scene.id].includes(`The answer is ${answer}.`), `${scene.id} text states the answer`)
  }
})

test('intuition, alternatives and selection have the required scene counts', () => {
  assert.ok(stageScenes('intuition').length >= 3)
  assert.ok(stageScenes('alternatives').length >= 3)
  assert.equal(stageScenes('selection').length, 1)
})

test('every guided scene yields at least one beat on a sample run', () => {
  const run = sampleRun({ target: [1, 2, 2], arr: [2, 1, 2] })
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    }
  }
})

test('text scenes narrate with two to four full sentences', () => {
  for (const stage of stages.filter(s => s.id !== 'implementation' && s.scenes)) {
    for (const scene of stage.scenes) {
      if (IMPLEMENTATION[scene.id]) continue
      const n = sentences(SCENE_TEXT[scene.id])
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const run = sampleRun({ target: [1, 2, 2], arr: [2, 1, 2] })
  for (const scene of stageScenes('implementation')) {
    const beats = getLearningSteps({ scene, run })
    const phase = IMPLEMENTATION[scene.id].phase
    assert.ok(beats.length > 0, `${scene.id} beats`)
    for (const beat of beats) assert.equal(beat.step.phase, phase, scene.id)
  }
  assert.equal(getLearningSteps({ scene: sceneOf('impl-count-target'), run }).length, 3)
  assert.equal(getLearningSteps({ scene: sceneOf('impl-count-arr'), run }).length, 3)
})

test('edge scenes do not depend on the current run', () => {
  for (const scene of stageScenes('requirements')) {
    assert.equal(getLearningSteps({ scene, run: null }).length, 1, scene.id)
  }
})

test('authored examples on the page parse and have distinct inputs', async () => {
  const src = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...src.matchAll(/input: '([^']+)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `count ${inputs.length}`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) {
    const { target, arr } = parseInput(text)
    assert.ok(target.length === arr.length)
  }
})
