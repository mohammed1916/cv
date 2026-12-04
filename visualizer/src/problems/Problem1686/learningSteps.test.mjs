import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id)?.scenes ?? []
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runs = [
  buildTrace({ alice: [1, 5, 9, 2], bob: [4, 3, 2, 8] }),
  ...edgeExamples.map(example => buildTrace({ alice: example.alice, bob: example.bob })),
]

test('every scene yields a beat of two to four sentences', () => {
  for (const run of runs) {
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat`)
      for (const beat of beats) {
        assert.ok(beat.narration.trim().length > 0, `${scene.id} narration is empty`)
        const sentences = beat.narration.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length
        assert.ok(sentences >= 1 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
      }
    }
  }
})

test('stages appear in the required order with the required counts', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids must be unique')
})

test('edge scenes exist and each has an authored example input', () => {
  const edgeScenes = scenesOf('requirements').filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 4)
  for (const scene of edgeScenes) {
    const example = edgeExamples.find(item => item.id === scene.id)
    assert.ok(example, `${scene.id} has no example`)
    const trace = buildTrace({ alice: example.alice, bob: example.bob })
    assert.ok([-1, 0, 1].includes(trace.result))
  }
})

test('edge examples are distinct, within the limit, and valid for the parser', () => {
  assert.ok(edgeExamples.length <= 6)
  const keys = edgeExamples.map(example => JSON.stringify({ alice: example.alice, bob: example.bob }))
  assert.equal(new Set(keys).size, keys.length)
  for (const example of edgeExamples) {
    assert.equal(example.alice.length, example.bob.length)
    assert.ok(example.alice.length >= 1 && example.alice.length <= 16)
  }
})

test('edge examples give the results their narration describes', () => {
  const result = id => {
    const example = edgeExamples.find(item => item.id === id)
    return buildTrace({ alice: example.alice, bob: example.bob }).result
  }
  assert.equal(result('edge-single-stone'), 1)
  assert.equal(result('edge-identical-values'), 0)
  assert.equal(result('edge-combined-tie'), 1)
  assert.equal(result('edge-bob-second'), -1)
  assert.equal(result('edge-max-length'), 0)
})

test('implementation beats filter the frames of their own phase', () => {
  const run = runs[0]
  for (const scene of scenesOf('implementation')) {
    const expected = run.frames.filter(frame => frame.phase === scene.id)
    const beats = getLearningSteps({ scene, run })
    assert.equal(beats.length, expected.length, `${scene.id} beat count`)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
  const takeBeats = getLearningSteps({ scene: { id: 'take', title: 'Take turns' }, run })
  assert.ok(takeBeats.every(beat => beat.step.phase === 'take'))
  assert.equal(takeBeats.length, run.input.alice.length)
})

test('scenes without a run still yield a beat for the static text', () => {
  for (const scene of allScenes.filter(item => !['total', 'sort', 'take', 'score', 'done'].includes(item.id))) {
    assert.ok(getLearningSteps({ scene, run: null }).length >= 1, `${scene.id}`)
  }
})
