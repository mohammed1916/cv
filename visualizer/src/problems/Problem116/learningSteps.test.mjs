import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EXAMPLE_FOR_SCENE, TRACE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const stage = id => guide.stages.find(item => item.id === id)

// Independent oracle: walk the levels by index ranges; each node points to the next index on its level.
function oracle(size) {
  const out = Array(size).fill(-1)
  let depth = 0
  for (let i = 0; i < size; i++) {
    const end = 2 ** (depth + 1) - 2
    if (i < end) out[i] = i + 1
    else depth += 1
  }
  return out
}

test('the guide has the required stages in order', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.equal(new Set(scenes.map(scene => scene.id)).size, scenes.length)
})

test('every implementation scene has a trace rule, and every edge scene has an example', () => {
  for (const scene of stage('implementation').scenes) assert.ok(TRACE_SCENES[scene.id], scene.id)
  for (const scene of stage('requirements').scenes) assert.ok(EXAMPLE_FOR_SCENE[scene.id], scene.id)
})

test('authored examples are valid and match the independent oracle', () => {
  for (const [key, values] of Object.entries(edgeExamples)) {
    assert.deepEqual(parseInput(JSON.stringify(values)), values, key)
    assert.deepEqual(edgeAnswers[key], oracle(values.length), key)
    assert.deepEqual(buildTrace(values).result, edgeAnswers[key], key)
  }
})

test('every scene yields narrated beats for several runs', () => {
  for (const values of [[], [3], edgeExamples.seven, edgeExamples.fifteen]) {
    const run = buildTrace(values)
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
    }
  }
})

test('implementation beats are real trace frames of the matching phase and line', () => {
  const run = buildTrace(edgeExamples.fifteen)
  let total = 0
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run })
    for (const beat of beats) {
      assert.ok(run.frames.includes(beat.frame), scene.id)
      assert.equal(beat.frame.phase, TRACE_SCENES[scene.id].phase)
      assert.equal(beat.frame.activeLine, TRACE_SCENES[scene.id].line)
    }
    total += beats.length
  }
  assert.equal(total, run.frames.length)
})

test('scenes that do not run fall back to a text beat without a frame', () => {
  const run = buildTrace([3])
  const beats = getLearningSteps({ scene: { id: 'link-siblings', title: 'Link' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].frame, undefined)
})
