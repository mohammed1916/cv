import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples, IMPLEMENTATION_SCENES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = (n, k) => buildTrace(parseInput(JSON.stringify({ n, k })))
const inputs = [...edgeExamples.map(e => e.input), { n: 2, k: 3 }, { n: 4, k: 3 }]

test('every scene in the guide yields at least one beat for every example', () => {
  for (const input of inputs) {
    const r = run(input.n, input.k)
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run: r })
      assert.ok(beats.length >= 1, `${scene.id} for n=${input.n} k=${input.k}`)
      for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
    }
  }
})

test('requirements stage has at least 8 scenes with unique ids, and edge scenes exist', () => {
  const req = guide.stages.find(s => s.id === 'requirements')
  assert.ok(req.scenes.length >= 8)
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const edge of edgeExamples) assert.ok(ids.includes(edge.id), edge.id)
})

test('implementation scenes match the trace phases', () => {
  const impl = guide.stages.find(s => s.id === 'implementation').scenes.map(s => s.id)
  assert.deepEqual(impl, IMPLEMENTATION_SCENES)
  const r = run(4, 3)
  for (const phase of IMPLEMENTATION_SCENES) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: r })
    const frames = r.frames.filter(f => f.phase === phase)
    if (frames.length) {
      assert.equal(beats.length, frames.length, phase)
      for (const beat of beats) assert.equal(beat.step.phase, phase)
    }
  }
})

test('the mirror and center paths both produce frames for their phases', () => {
  assert.ok(run(2, 3).frames.some(f => f.phase === 'mirror'))
  assert.ok(run(6, 32).frames.some(f => f.phase === 'middle'))
})

test('edge examples have no duplicate inputs', () => {
  const keys = edgeExamples.map(e => JSON.stringify(e.input))
  assert.equal(new Set(keys).size, keys.length)
})
