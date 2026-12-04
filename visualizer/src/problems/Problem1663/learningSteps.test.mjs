import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'
import storyguide from './storyGuide.json' with { type: 'json' }

const scenes = storyguide.guidedTutorial.stages.flatMap(stage => stage.scenes ?? [])
const run = input => buildTrace(parseInput(JSON.stringify(input)))
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  const r = run({ n: 4, k: 40 })
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: r })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.narration.trim(), scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('edge scenes exist in the requirements stage and have example inputs', () => {
  const requirements = storyguide.guidedTutorial.stages.find(stage => stage.id === 'requirements').scenes.map(s => s.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 5)
  for (const id of edges) assert.ok(edgeExamples[id], id)
  const keys = Object.values(edgeExamples).map(v => JSON.stringify(v))
  assert.equal(new Set(keys).size, keys.length)
})

test('edge example inputs run and keep the letter sum exact', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    const r = run(input)
    const sum = [...r.result].reduce((s, c) => s + c.charCodeAt(0) - 96, 0)
    assert.equal(sum, input.k, id)
    assert.equal(r.result.length, input.n, id)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const r = run({ n: 4, k: 40 })
  const byId = id => scenes.find(scene => scene.id === id)
  const start = getLearningSteps({ scene: byId('impl-start'), run: r })
  const place = getLearningSteps({ scene: byId('impl-place'), run: r })
  const done = getLearningSteps({ scene: byId('impl-done'), run: r })
  assert.ok(start.every(beat => beat.step.phase === 'start'))
  assert.equal(place.length, 4)
  assert.ok(place.every(beat => beat.step.phase === 'place'))
  assert.ok(done.every(beat => beat.step.phase === 'done'))
  assert.equal(done.length, 1)
})

test('no scene yields beats without a run', () => {
  for (const scene of scenes) assert.deepEqual(getLearningSteps({ scene, run: null }), [])
})
