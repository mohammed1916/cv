import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { getLearningSteps, edgeExampleInputs } from './learningSteps.js'
import { buildTrace, parseInput, examples, phases } from './algorithm.js'

const dir = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(dir, 'storyGuide.json'), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runs = examples.map(example => buildTrace(parseInput(example.input)))

test('every authored scene yields at least one beat on every example', () => {
  for (const run of runs) {
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields no beat`)
    }
  }
})

test('every beat is two to four sentences', () => {
  for (const run of runs) {
    for (const scene of scenes) {
      for (const beat of getLearningSteps({ scene, run })) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id}: ${n} sentences`)
      }
    }
  }
})

test('edge scenes exist and each has an authored example input', () => {
  const edge = scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edge.length >= 3)
  for (const scene of edge) {
    assert.ok(edgeExampleInputs[scene.id], `${scene.id} has no example`)
    const run = buildTrace(parseInput(edgeExampleInputs[scene.id]))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('requirement and intuition, alternatives, selection stages meet the minimum scene counts', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
})

test('implementation beats filter the trace frames for their phase', () => {
  const run = buildTrace(parseInput('[5,5,7,9,9,9,4]'))
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes
  assert.deepEqual(implementation.map(scene => scene.id), phases.map(phase => phase.id))
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, scene.id)
    })
  }
})
