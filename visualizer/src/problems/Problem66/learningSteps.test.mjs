import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENES, TRACE_SCENES, rejectedExample, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = digits => buildTrace(parseInput(JSON.stringify(digits)))

// Independent oracle: add one using BigInt arithmetic on the decimal string.
const oracle = digits => [...(BigInt(digits.join('')) + 1n).toString()].map(Number)

test('guide has the required stages and sources', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every scene has authored narration or trace beats', () => {
  const current = run([1, 2, 9])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(typeof beat.narration === 'string' && beat.narration !== scene.title, scene.id)
  }
})

test('edge examples are valid input and match the BigInt oracle', () => {
  for (const [key, digits] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(digits)), key)
    assert.deepEqual(edgeAnswers[key], oracle(digits), key)
    assert.deepEqual(run(digits).result, edgeAnswers[key], key)
  }
  for (const key of Object.values(EDGE_SCENES)) assert.ok(edgeExamples[key], key)
  assert.throws(() => parseInput(JSON.stringify(rejectedExample)))
})

test('implementation beats are real frames that satisfy their scene filter', () => {
  for (const digits of [[1, 2, 9], [9, 9], [4]]) {
    const current = run(digits)
    for (const [id, filter] of Object.entries(TRACE_SCENES)) {
      for (const beat of getLearningSteps({ scene: { id, title: id }, run: current })) {
        if (!beat.frame) continue
        assert.ok(current.frames.includes(beat.frame), id)
        assert.ok(filter(beat.frame), id)
      }
    }
  }
})
