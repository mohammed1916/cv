import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeCases, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(s => s.id === id).scenes
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(s => s.trim()).length

// Sample runs: one that has every phase, one already sorted (no prefix or pair steps).
const runs = [buildTrace([2, 6, 1, 5, 3, 9, 4]), buildTrace([0, 1, 2, 3])]

test('every scene yields a beat with 2 to 4 sentences', () => {
  for (const run of runs) {
    for (const stage of stages) {
      for (const scene of stage.scenes ?? []) {
        const beats = getLearningSteps({ scene, run })
        assert.ok(beats.length >= 1, `${scene.id} yields no beat`)
        for (const beat of beats) {
          const n = sentences(beat.narration)
          assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${beat.narration}`)
        }
      }
    }
  }
})

test('requirement stage has at least 8 edge scenes, each with a matching edge case', () => {
  const requirements = scenesOf('requirements')
  assert.ok(requirements.length >= 8)
  const ids = new Set(edgeCases.map(e => e.id))
  for (const scene of requirements) assert.ok(ids.has(scene.id), scene.id)
})

test('scene ids are unique and stage counts meet the brief', () => {
  const all = stages.flatMap(s => (s.scenes ?? []).map(scene => scene.id))
  assert.equal(new Set(all).size, all.length)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('implementation beats only use frames of the scene phase', () => {
  const run = runs[0]
  for (const [id, phase] of [['impl-start', 'start'], ['impl-suffix', 'suffix'], ['impl-prefix', 'prefix'], ['impl-pair', 'pair'], ['impl-done', 'done']]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, id)
    for (const beat of beats) assert.equal(beat.step.phase, phase, id)
  }
})

test('implementation beats fall back cleanly when a trace has no such phase', () => {
  const sorted = runs[1]
  const beats = getLearningSteps({ scene: { id: 'impl-pair', title: 'Join' }, run: sorted })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge examples are distinct, authored and at most six', () => {
  assert.ok(edgeExamples.length <= 6)
  const inputs = edgeExamples.map(e => e.input)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const e of edgeExamples) assert.doesNotThrow(() => parseInput(e.input))
})

test('edge example arrays solve to the brute force answer', () => {
  const brute = arr => {
    const sorted = a => a.every((v, i) => i === 0 || a[i - 1] <= v)
    for (let len = 0; len <= arr.length; len++) for (let s = 0; s + len <= arr.length; s++) {
      if (sorted([...arr.slice(0, s), ...arr.slice(s + len)])) return len
    }
    return arr.length
  }
  for (const e of edgeCases) assert.equal(buildTrace(e.input).result, brute(e.input), e.id)
})
