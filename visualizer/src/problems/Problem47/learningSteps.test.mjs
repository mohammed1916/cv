import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_FOR_SCENE, PHASE_BY_SCENE, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => buildTrace(parseInput(JSON.stringify(input)))

// Independent oracle: build every ordering of positions and count distinct value sequences with a set.
function oracle(values) {
  const seen = new Set()
  const walk = (rest, acc) => {
    if (!rest.length) { seen.add(acc.join(',')); return }
    rest.forEach((v, i) => walk([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, v]))
  }
  walk(values, [])
  return seen.size
}
const SAMPLES = [[2, 2, 5], [7], [1, 2, 3]]
const REJECTED = []

test('guide has the required stages and sources', () => {
  const ids = guide.stages.map(stage => stage.id)
  for (const id of ['problem', 'requirements', 'intuition', 'selection', 'implementation']) assert.ok(ids.includes(id), id)
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  const walkthrough = guide.stages.find(stage => stage.id === 'walkthrough')
  if (walkthrough) assert.equal(walkthrough.source, 'algorithm-trace')
})

test('every scene has authored narration or trace beats', () => {
  for (const input of SAMPLES) {
    const current = run(input)
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) assert.ok(typeof beat.narration === 'string' && beat.narration.trim() && beat.narration !== scene.title, scene.id)
    }
  }
})

test('edge examples are valid input and match the independent oracle', () => {
  for (const [key, input] of Object.entries(edgeExamples)) {
    if (REJECTED.includes(key)) { assert.throws(() => run(input), key); continue }
    assert.doesNotThrow(() => run(input), key)
    assert.deepEqual(edgeAnswers[key], oracle(input), key)
    assert.deepEqual(run(input).result.length, edgeAnswers[key], key)
  }
  for (const key of Object.values(EDGE_FOR_SCENE)) assert.ok(key in edgeExamples, key)
})

test('implementation beats are real frames of their scene', () => {
  for (const input of SAMPLES) {
    const current = run(input)
    for (const [id, rule] of Object.entries(PHASE_BY_SCENE)) {
      for (const beat of getLearningSteps({ scene: { id, title: id }, run: current })) {
        const frame = beat.frame
        if (!frame) continue
        assert.ok(current.frames.includes(frame), id)
        assert.ok(frame.phase === rule, id)
      }
    }
  }
})
