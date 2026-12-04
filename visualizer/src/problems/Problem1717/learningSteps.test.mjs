import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, phases } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const runOf = text => buildTrace(parseInput(text))

const sample = runOf('{"s":"babab","x":5,"y":2}')
const edgeRuns = Object.fromEntries(Object.entries(edgeExamples).map(([id, example]) => [id, runOf(example.input)]))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('storyguide keeps legacy keys and orders the guided stages', () => {
  assert.equal(guide.number, '1717')
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.deepEqual(scenesOf('implementation').map(scene => scene.id), phases.map(phase => phase.id).slice(0, 4))
})

test('every non-walkthrough scene yields a beat of two to four sentences', () => {
  for (const run of [sample, ...Object.values(edgeRuns)]) {
    for (const stage of stages.filter(stage => stage.source !== 'algorithm-trace')) {
      for (const scene of stage.scenes) {
        const beats = getLearningSteps({ scene, run })
        assert.ok(beats.length >= 1, `${scene.id} yields no beat`)
        for (const beat of beats) {
          const count = sentences(beat.narration)
          assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
        }
      }
    }
  }
})

test('edge scenes exist and their edge inputs give the expected answers', () => {
  const requirementIds = scenesOf('requirements').map(scene => scene.id)
  for (const id of ['equal-scores', 'no-removable-pairs', 'exposed-pair', 'single-letter']) {
    assert.ok(requirementIds.includes(id), `missing edge scene ${id}`)
    assert.ok(getLearningSteps({ scene: { id, title: id }, run: edgeRuns[id] }).length >= 1)
  }
  assert.equal(edgeRuns['equal-scores'].result, 8)
  assert.equal(edgeRuns['no-removable-pairs'].result, 0)
  assert.equal(edgeRuns['exposed-pair'].result, 6)
  assert.equal(edgeRuns['single-letter'].result, 0)
})

test('implementation beats filter the frames of their own phase', () => {
  for (const id of ['choose', 'first', 'second', 'done']) {
    const frames = sample.frames.filter(frame => frame.phase === id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    if (frames.length) {
      assert.equal(beats.length, frames.length, id)
      for (const beat of beats) assert.equal(beat.step.phase, id)
    } else {
      assert.equal(beats.length, 1, id)
      assert.equal(beats[0].step, null)
    }
  }
})

test('the second pass with no letters left still explains itself', () => {
  const run = runOf('{"s":"ab","x":2,"y":1}')
  const beats = getLearningSteps({ scene: { id: 'second', title: 'Second pass' }, run })
  assert.equal(beats.length, 1)
  assert.match(beats[0].narration, /adds no points/)
})

test('authored edge examples are distinct', () => {
  const inputs = Object.values(edgeExamples).map(example => example.input)
  assert.equal(new Set(inputs).size, inputs.length)
  assert.ok(inputs.length <= 6)
})
