import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExampleInputs } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runs = [undefined, ...examples.map(example => buildTrace(parseInput(example.input)))]

test('storyGuide stages are in order with the required scene counts', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields a beat, with or without a run', () => {
  for (const scene of allScenes) {
    for (const run of runs) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields a beat`)
      for (const beat of beats) assert.ok(beat.narration.length > 0)
    }
  }
})

test('every beat is two to four sentences', () => {
  for (const scene of allScenes) {
    for (const run of runs) {
      for (const beat of getLearningSteps({ scene, run })) {
        const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
        assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
      }
    }
  }
})

test('edge scenes exist and each has a valid example input', () => {
  const edgeScenes = allScenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 4)
  for (const scene of edgeScenes) {
    const input = edgeExampleInputs[scene.id]
    assert.ok(input, `${scene.id} has an edge input`)
    const run = buildTrace(parseInput(input))
    assert.ok(getLearningSteps({ scene, run }).length >= 1)
  }
  const inputs = Object.values(edgeExampleInputs)
  assert.equal(new Set(inputs).size, inputs.length)
  assert.ok(!inputs.some(input => examples.some(example => example.input === input)), 'edge inputs are not duplicated in examples')
})

test('edge scenes pick the frames that show their case', () => {
  const clamp = buildTrace(parseInput(edgeExampleInputs['edge-parent-at-root']))
  const clampBeats = getLearningSteps({ scene: { id: 'edge-parent-at-root' }, run: clamp })
  assert.equal(clampBeats[0].step.kind, 'up')
  assert.equal(clampBeats[0].step.snapshot.depth, 0)

  const back = buildTrace(parseInput(edgeExampleInputs['edge-return-to-root']))
  const backBeats = getLearningSteps({ scene: { id: 'edge-return-to-root' }, run: back })
  assert.equal(backBeats.length, 1)
  assert.equal(backBeats[0].step.snapshot.depth, 0)
})

test('implementation beats filter the matching trace phase', () => {
  const run = buildTrace(parseInput(examples[0].input))
  const moves = run.frames.filter(f => f.phase === 'move')
  const start = getLearningSteps({ scene: { id: 'impl-start' }, run })
  const move = getLearningSteps({ scene: { id: 'impl-move' }, run })
  const done = getLearningSteps({ scene: { id: 'impl-done' }, run })
  assert.ok(start.every(beat => beat.step.phase === 'start'))
  assert.equal(move.length, moves.length)
  assert.ok(move.every(beat => beat.step.phase === 'move'))
  assert.ok(done.every(beat => beat.step.phase === 'done'))
})
