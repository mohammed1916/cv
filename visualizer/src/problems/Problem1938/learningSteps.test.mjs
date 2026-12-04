import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const requirementIds = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const current = { parents: [-1, 0, 0, 2, 2, 1], queries: [[3, 1], [5, 6], [4, 0]] }
const run = { input: current, ...buildTrace(current) }

test('every requirement edge case has its own scene that yields a beat', () => {
  for (const id of Object.keys(edgeScenes)) assert.ok(requirementIds.includes(id), id)
  for (const id of Object.keys(edgeScenes)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every scene yields narrated beats of two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation beats come from the trace frames with the matching phase', () => {
  for (const id of ['enter', 'query', 'leave', 'done']) {
    const expected = run.frames.filter(frame => frame.phase === id)
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(expected.length >= 1, id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, id)
    })
  }
})

test('implementation scene ids in the guide match the trace phases', () => {
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes.map(scene => scene.id)
  assert.deepEqual(implementation, ['enter', 'query', 'leave', 'done'])
})

test('edge-case examples are small, distinct and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [id, { example, expect }] of Object.entries(edgeScenes)) {
    assert.deepEqual(buildTrace(edgeExamples[example]).result, expect, id)
  }
})
