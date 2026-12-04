import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { getLearningSteps, EDGE_EXAMPLES, TRACE_SCENES } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const stages = guide.stages
const sceneOf = id => stages.flatMap(stage => stage.scenes ?? []).find(scene => scene.id === id)
const run = buildTrace(parseInput('{"rows":[4,1,3],"cols":[2,5,1]}'))

function sentenceCount(text) {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean).length
}

test('stage order and minimum scene counts match the brief', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 5)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length > 0, `no beat for ${scene.id}`)
      for (const beat of beats) {
        const n = sentenceCount(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('every scene also yields a beat for each edge example run', () => {
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      if (TRACE_SCENES[scene.id]) continue
      assert.ok(getLearningSteps({ scene, run }).length > 0, scene.id)
    }
  }
})

test('edge scenes exist and each example-based edge scene has an example', () => {
  const requirements = stages.find(s => s.id === 'requirements').scenes.map(s => s.id)
  for (const id of Object.keys(EDGE_EXAMPLES)) {
    assert.ok(requirements.includes(id), `missing edge scene ${id}`)
  }
  for (const id of ['edge-totals-match', 'edge-not-unique']) {
    assert.ok(requirements.includes(id), `missing requirement scene ${id}`)
  }
})

test('edge examples are valid, unique, and no more than six', () => {
  const inputs = Object.values(EDGE_EXAMPLES)
  assert.ok(inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) {
    const { rows, cols } = parseInput(text)
    const result = buildTrace(parseInput(text)).result
    assert.equal(result.length, rows.length)
    result.forEach((row, r) => assert.equal(row.reduce((a, b) => a + b, 0), rows[r]))
    cols.forEach((c, k) => assert.equal(result.reduce((a, row) => a + row[k], 0), c))
  }
})

test('implementation beats filter the matching trace frames', () => {
  for (const [sceneId, phase] of Object.entries(TRACE_SCENES)) {
    const scene = sceneOf(sceneId)
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, sceneId)
    beats.forEach((beat, k) => {
      assert.equal(beat.step.phase, phase)
      assert.equal(beat.step, expected[k])
    })
  }
})

test('the implementation stage covers every trace phase once', () => {
  const phases = stages.find(s => s.id === 'implementation').scenes.map(s => s.id)
  assert.deepEqual(phases.map(id => TRACE_SCENES[id]).sort(), ['advance', 'compare', 'done', 'place', 'start'])
})

test('a scene with no run yields no beats for run-dependent scenes', () => {
  assert.deepEqual(getLearningSteps({ scene: sceneOf('trace-place'), run: undefined }), [])
  assert.deepEqual(getLearningSteps({ scene: sceneOf('expected-grid'), run: undefined }), [])
})
