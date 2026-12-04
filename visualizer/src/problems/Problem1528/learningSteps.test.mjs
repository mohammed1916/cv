import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import storyguide from './storyGuide.json' with { type: 'json' }

const run = buildTrace(parseInput('{"s":"harvest","indices":[2,0,5,6,1,3,4]}'))
const stages = storyguide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes ?? []
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every authored scene yields a beat of 2 to 4 sentences', () => {
  for (const stage of stages.filter(stage => stage.scenes)) {
    for (const scene of stage.scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length > 0, `${scene.id} has no beat`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('stage minimums: requirements 8, intuition 3, alternatives 3, selection 1', () => {
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  const ids = stages.flatMap(stage => (stage.scenes ?? []).map(scene => scene.id))
  assert.equal(new Set(ids).size, ids.length, 'scene ids must be unique')
})

test('edge scenes exist and every edge example is a valid input', () => {
  const edgeIds = scenesOf('requirements').map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.deepEqual(edgeIds.sort(), Object.keys(EDGE_EXAMPLES).sort())
  for (const input of Object.values(EDGE_EXAMPLES)) assert.doesNotThrow(() => parseInput(input))
})

test('implementation beats filter the matching trace frames', () => {
  for (const id of ['start', 'place', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frames = run.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'place', title: 'Move' }, run }).length, run.input.s.length)
})

test('no run yields no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'place', title: 'Move' }, run: null }), [])
})
