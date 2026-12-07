import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENE_EXAMPLE, PHASE_BY_SCENE, MAX_BEATS, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => buildTrace(parseInput(JSON.stringify(nums)))

// Independent oracle: n distinct values have n! orderings.
const factorial = n => (n <= 1 ? 1 : n * factorial(n - 1))

test('guide has the required stages and sources', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every scene has authored narration or trace beats', () => {
  const current = run([1, 2, 3])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(typeof beat.narration === 'string' && beat.narration !== scene.title, scene.id)
  }
})

test('edge examples are valid input and match the factorial count and distinct orderings', () => {
  for (const [key, nums] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(nums)), key)
    assert.equal(edgeAnswers[key], factorial(nums.length), key)
    const result = run(nums).result
    assert.equal(result.length, edgeAnswers[key], key)
    assert.equal(new Set(result.map(p => JSON.stringify(p))).size, result.length, key)
    for (const p of result) assert.deepEqual([...p].sort((a, b) => a - b), [...nums].sort((a, b) => a - b), key)
  }
  for (const key of Object.values(EDGE_SCENE_EXAMPLE)) assert.ok(edgeExamples[key], key)
})

test('implementation beats are real frames of the matching phase, capped at MAX_BEATS', () => {
  for (const nums of [[1, 2, 3], [4], [1, 2, 3, 4]]) {
    const current = run(nums)
    for (const [id, phase] of Object.entries(PHASE_BY_SCENE)) {
      const beats = getLearningSteps({ scene: { id, title: id }, run: current })
      assert.ok(beats.length <= MAX_BEATS, id)
      for (const beat of beats) {
        if (!beat.frame) continue
        assert.ok(current.frames.includes(beat.frame), id)
        assert.equal(beat.frame.phase, phase, id)
      }
    }
  }
})
