import test from 'node:test'
import assert from 'node:assert/strict'
import { getLearningSteps, edgeExamples, examplesUsed, runFor } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'
import guide from './storyGuide.json' with { type: 'json' }

const stages = guide.guidedTutorial.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const run = buildTrace(parseInput('"lemonade"'))
const sentences = text => text.split(/[.!?]+(?:\s|$)/).filter(part => part.trim()).length

test('every scene yields at least one beat with narration of 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `scene ${scene.id} has no beat`)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `scene ${scene.id} has ${n} sentences`)
    }
  }
})

test('stage counts match the brief', () => {
  const count = id => stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('edge scenes exist and every edge example is authored and unique', () => {
  const edgeScenes = scenes.filter(s => s.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 3)
  for (const scene of edgeScenes) assert.ok(edgeExamples[scene.id], `no input for ${scene.id}`)
  assert.ok(examplesUsed.length <= 6)
  assert.equal(new Set(examplesUsed).size, examplesUsed.length)
  for (const text of examplesUsed) assert.equal(runFor(text).frames.at(-1).phase, 'done')
})

test('implementation beats contain only frames of their phase', () => {
  for (const phase of ['split', 'left', 'right', 'done']) {
    const scene = scenes.find(s => s.id === phase)
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
})
