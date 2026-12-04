import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, PHASE_SCENES, getLearningSteps, runsOf } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
// A mixed input that reaches every trace phase: start, compare, extend, restart, record and done.
const sampleRun = buildTrace(parseInput('aaabbc'))

test('the requirements stage has at least eight edge-case scenes, and each one has a fixed input', () => {
  const edgeScenes = scenesOf('requirements')
  assert.ok(edgeScenes.length >= 8, `found ${edgeScenes.length}`)
  for (const key of Object.keys(EDGE_CASES)) {
    assert.ok(edgeScenes.some(scene => scene.id === `edge-${key}`), `missing edge-${key}`)
  }
  assert.equal(edgeScenes.length, Object.keys(EDGE_CASES).length)
})

test('the guided stages come in the required order and walkthrough is the algorithm trace', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
})

test('every guided scene yields at least one beat, with the run used by the implementation scenes', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: sampleRun })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration, scene.id)
  }
})

test('every text scene narrates in two to four full sentences', () => {
  for (const scene of allScenes) {
    if (scene.id in PHASE_SCENES) continue
    for (const beat of getLearningSteps({ scene, run: sampleRun })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation beats come only from the frames of their phase', () => {
  for (const scene of scenesOf('implementation')) {
    const { phase } = PHASE_SCENES[scene.id]
    const beats = getLearningSteps({ scene, run: sampleRun })
    const expected = sampleRun.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step.phase, phase, scene.id)
      assert.equal(beat.step, expected[i], scene.id)
    })
  }
})

test('the edge examples give the answers their scenes state', () => {
  for (const [key, edge] of Object.entries(EDGE_CASES)) {
    const run = buildTrace(parseInput(edge.input))
    assert.equal(run.result, edge.answer, key)
    const [beat] = getLearningSteps({ scene: { id: `edge-${key}`, title: key }, run: sampleRun })
    assert.ok(beat.narration.includes(`${edge.answer}`), key)
  }
})

test('run splitting reports each run and its length', () => {
  assert.deepEqual(runsOf('aabbbc').map(run => run.length), [2, 3, 1])
  assert.deepEqual(runsOf('abab').map(run => run.length), [1, 1, 1, 1])
})
