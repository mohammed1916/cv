import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, learningExamples, edgeExamples, EDGE_SCENE_IDS } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runOf = input => buildTrace(parseInput(input))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene yields a beat for every authored example', () => {
  for (const example of learningExamples) {
    const run = runOf(example.input)
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} on ${example.id}`)
      for (const beat of beats) assert.ok(beat.narration.length > 0)
    }
  }
})

test('narration beats have two to four sentences', () => {
  for (const example of learningExamples) {
    const run = runOf(example.input)
    for (const scene of allScenes) {
      for (const beat of getLearningSteps({ scene, run })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences in "${beat.narration}"`)
      }
    }
  }
})

test('requirements and intuition and alternatives meet the minimum scene counts', () => {
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('edge scenes exist in the requirements stage and each has an edge example', () => {
  const requirementIds = scenesOf('requirements').map(scene => scene.id)
  for (const id of EDGE_SCENE_IDS) {
    assert.ok(requirementIds.includes(id), id)
    assert.ok(edgeExamples.some(example => example.id === id), id)
  }
  assert.equal(edgeExamples.length, EDGE_SCENE_IDS.length)
})

test('implementation beats filter the matching trace frames', () => {
  const run = runOf(learningExamples[1].input)
  const phaseOf = { 'impl-start': 'start', 'impl-pick': 'pick', 'impl-push': 'push', 'impl-done': 'done' }
  for (const scene of scenesOf('implementation')) {
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === phaseOf[scene.id])
    if (!expected.length) continue
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
    for (const beat of beats) assert.equal(beat.step.phase, phaseOf[scene.id])
  }
})

test('examples are at most six, unique and well formed', () => {
  assert.ok(learningExamples.length <= 6)
  assert.equal(new Set(learningExamples.map(example => example.input)).size, learningExamples.length)
  for (const example of learningExamples) assert.doesNotThrow(() => parseInput(example.input))
})

test('edge examples produce the expected answers', () => {
  assert.equal(runOf(edgeExamples.find(e => e.id === 'window-one').input).result, 5)
  assert.equal(runOf(edgeExamples.find(e => e.id === 'window-full').input).result, 11)
  assert.equal(runOf(edgeExamples.find(e => e.id === 'single-cell').input).result, 9)
  assert.equal(runOf(edgeExamples.find(e => e.id === 'all-negative').input).result, -13)
})
