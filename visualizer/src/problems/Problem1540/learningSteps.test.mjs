import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_SCENE_IDS, edgeExamples, IMPLEMENTATION_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const scenes = guide.guidedTutorial.stages.filter(stage => stage.scenes).flatMap(stage => stage.scenes)
const runOf = input => buildTrace(parseInput(JSON.stringify(input)))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const sampleRuns = [
  runOf({ s: 'abc', t: 'bcd', k: 60 }),
  runOf({ s: 'aaaa', t: 'bbbb', k: 3 }),
  runOf({ s: 'ab', t: 'ab', k: 0 }),
  ...Object.values(edgeExamples).map(runOf),
]

test('every guided scene yields a beat for each sample run', () => {
  for (const run of sampleRuns) {
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat for ${JSON.stringify(run.input)}`)
    }
  }
})

test('guided scene ids are unique and the stage counts match the brief', () => {
  assert.equal(new Set(scenes.map(s => s.id)).size, scenes.length)
  const count = id => guide.guidedTutorial.stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 5)
})

test('edge scenes exist in the guide and have an authored example', () => {
  const ids = new Set(scenes.map(s => s.id))
  for (const id of EDGE_SCENE_IDS) {
    assert.ok(ids.has(id), `missing edge scene ${id}`)
    assert.ok(edgeExamples[id], `missing example for ${id}`)
  }
  const inputs = Object.values(edgeExamples).map(e => JSON.stringify(e))
  assert.equal(new Set(inputs).size, inputs.length, 'edge examples must not duplicate')
  assert.ok(inputs.length <= 6)
})

test('implementation beats filter the matching trace frames', () => {
  for (const run of sampleRuns) {
    for (const [id, phase] of Object.entries(IMPLEMENTATION_PHASES)) {
      const beats = getLearningSteps({ scene: { id, title: id }, run })
      const expected = run.frames.filter(f => f.phase === phase)
      if (expected.length === 0) {
        assert.equal(beats.length, 1)
        assert.equal(beats[0].step, null)
        continue
      }
      assert.equal(beats.length, expected.length, id)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
    }
  }
})

test('edge scenes show the expected answer in their trace', () => {
  assert.equal(runOf(edgeExamples['different-lengths']).result, false)
  assert.equal(runOf(edgeExamples['equal-strings']).result, true)
  assert.equal(runOf(edgeExamples['repeated-shift-deadline']).result, false)
  assert.equal(runOf(edgeExamples['wrap-around']).result, true)
})

test('every beat is two to four sentences', () => {
  for (const run of sampleRuns) {
    for (const scene of scenes) {
      for (const beat of getLearningSteps({ scene, run })) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${beat.narration}`)
      }
    }
  }
})
