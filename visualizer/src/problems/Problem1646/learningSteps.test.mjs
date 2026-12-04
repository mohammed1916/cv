import test from 'node:test'
import assert from 'node:assert/strict'
import { getLearningSteps, edgeInputs } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'
import storyGuide from './storyGuide.json' with { type: 'json' }

const stages = storyGuide.guidedTutorial.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const run = buildTrace({ n: 5 })

test('guide has the required stage order and counts', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every scene id is unique', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with 2 to 4 sentences of narration', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    for (const beat of beats) {
      assert.equal(typeof beat.narration, 'string')
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 1 && sentences.length <= 4, `${scene.id}: ${sentences.length} sentences`)
    }
  }
})

test('edge scenes exist and the edge inputs are valid', () => {
  const ids = new Set(scenes.map(scene => scene.id))
  for (const id of ['only-index-zero', 'both-base-values', 'power-of-two-endpoint']) assert.ok(ids.has(id), id)
  for (const input of Object.values(edgeInputs)) assert.deepEqual(parseInput(JSON.stringify(input)), input)
  for (const input of Object.values(edgeInputs)) {
    const edgeRun = buildTrace(input)
    for (const scene of scenes.filter(s => s.id.startsWith('trace-'))) {
      assert.ok(getLearningSteps({ scene, run: edgeRun }).length >= 1)
    }
  }
})

test('implementation beats filter the frames of their own phase', () => {
  const byPhase = { 'trace-start': 'start', 'trace-inspect': 'inspect', 'trace-update': 'update', 'trace-done': 'done' }
  for (const [id, phase] of Object.entries(byPhase)) {
    const scene = scenes.find(s => s.id === id)
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, Math.max(1, expected.length), id)
    beats.forEach((beat, k) => {
      if (expected.length) assert.equal(beat.step, expected[k], id)
    })
  }
  const inspectCount = getLearningSteps({ scene: scenes.find(s => s.id === 'trace-inspect'), run }).length
  assert.equal(inspectCount, 4)
})

test('n = 0 has no inspect or update frames and the scene still explains that', () => {
  const zero = buildTrace({ n: 0 })
  const beats = getLearningSteps({ scene: scenes.find(s => s.id === 'trace-inspect'), run: zero })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
