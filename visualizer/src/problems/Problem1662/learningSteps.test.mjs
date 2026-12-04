import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, EDGE_SCENES } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sample = buildTrace({ word1: ['ab', 'c'], word2: ['a', 'bc'] })
const mismatch = buildTrace({ word1: ['ab'], word2: ['ac'] })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene yields a beat with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    for (const run of [sample, mismatch]) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
      }
    }
  }
})

test('the guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('edge scenes exist, are unique, and their inputs are distinct and valid', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
  const edgeIds = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(edgeIds.length >= 8)
  for (const id of edgeIds) assert.ok(EDGE_SCENES[id], `${id} needs an edge input`)
})

test('implementation beats filter the matching trace frames', () => {
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run: sample })
    const expected = sample.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, index) => assert.equal(beat.step, expected[index]))
  }
})
