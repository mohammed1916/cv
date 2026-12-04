import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput, examples, phases } from './algorithm.js'
import { getLearningSteps, EDGE_INPUTS } from './learningSteps.js'
import storyGuide from './storyGuide.json' with { type: 'json' }

const { stages } = storyGuide.guidedTutorial
const allScenes = stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ stage: stage.id, scene })))
const sampleRun = buildTrace(parseInput(examples[4].input))

function sentenceCount(text) {
  return (text.match(/[^.!?]+[.!?]+/g) ?? []).length
}

test('stages follow the required order and counts', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => stages.find(stage => stage.id === id).scenes?.length ?? 0
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 5)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every scene id is unique and yields a beat with 2 to 4 sentences', () => {
  const ids = allScenes.map(item => item.scene.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const { scene, stage } of allScenes) {
    if (stage === 'walkthrough') continue
    const beats = getLearningSteps({ scene, run: sampleRun })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const n = sentenceCount(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id}: ${n} sentences`)
    }
  }
})

test('edge scenes exist and their example inputs answer as described', () => {
  const edgeScenes = allScenes.filter(item => item.scene.id.startsWith('edge-')).map(item => item.scene.id)
  assert.deepEqual(edgeScenes.sort(), Object.keys(EDGE_INPUTS).sort())
  assert.equal(buildTrace(parseInput(EDGE_INPUTS['edge-already-divisible'])).result, 0)
  assert.equal(buildTrace(parseInput(EDGE_INPUTS['edge-whole-only'])).result, -1)
  assert.equal(buildTrace(parseInput(EDGE_INPUTS['edge-one-element'])).result, 1)
  for (const input of Object.values(EDGE_INPUTS)) assert.ok(examples.some(example => example.input === input))
})

test('examples are unique, original and within the limit', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(example => example.input)).size, examples.length)
})

test('implementation beats filter the matching trace phase', () => {
  const implScenes = allScenes.filter(item => item.stage === 'implementation').map(item => item.scene)
  for (const scene of implScenes) {
    const phase = scene.id.replace('impl-', '')
    const beats = getLearningSteps({ scene, run: sampleRun })
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, scene.id)
    }
    const expected = sampleRun.frames.filter(frame => frame.phase === phase).length
    assert.equal(beats.filter(beat => beat.step).length, expected, scene.id)
  }
  const phaseIds = new Set(phases.map(item => item.id))
  for (const scene of implScenes) assert.ok(phaseIds.has(scene.id.replace('impl-', '')))
})
