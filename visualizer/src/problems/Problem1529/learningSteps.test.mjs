import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(s => s.id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const IMPL = { 'impl-start': 'start', 'impl-flip': 'flip', 'impl-match': 'match', 'impl-done': 'done' }
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runFor = bits => ({ input: bits, ...buildTrace(bits) })

test('the guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('requirements has at least eight scenes with each edge case as its own scene', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8, `found ${ids.length}`)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
  for (const id of Object.keys(edgeExamples).filter(k => k.startsWith('edge-'))) assert.ok(ids.includes(id), id)
})

test('intuition and alternatives have at least three scenes, selection exactly one', () => {
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
})

test('implementation has one scene per trace phase', () => {
  assert.deepEqual(sceneIds('implementation').map(id => IMPL[id]), ['start', 'flip', 'match', 'done'])
})

test('every scene yields beats of two to four sentences on a real run', () => {
  for (const bits of Object.values(edgeExamples)) {
    const run = runFor(parseInput(JSON.stringify(bits)))
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      // A flip or match scene has no beats on an input that never reaches that phase.
      const phase = IMPL[scene.id]
      if (!phase || run.frames.some(f => f.phase === phase)) assert.ok(beats.length >= 1, `${scene.id} on ${bits} has no beat`)
      for (const beat of beats) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} on ${bits} has ${n} sentences`)
      }
    }
  }
})

test('edge scenes exist and every edge example is valid and distinct', () => {
  const values = Object.values(edgeExamples)
  assert.ok(values.length <= 6)
  assert.equal(new Set(values).size, values.length, 'no duplicate examples')
  for (const bits of values) assert.doesNotThrow(() => parseInput(JSON.stringify(bits)))
  const ids = allScenes.map(s => s.id)
  for (const id of Object.keys(edgeExamples).filter(k => k.startsWith('edge-'))) assert.ok(ids.includes(id), id)
})

test('implementation beats filter exactly the frames of their phase', () => {
  const run = runFor('0110')
  for (const [id, phase] of Object.entries(IMPL)) {
    const scene = allScenes.find(s => s.id === id)
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k], id))
  }
})

test('the flip beats match the count of flips in the trace', () => {
  const run = runFor('1010')
  const scene = allScenes.find(s => s.id === 'impl-flip')
  assert.equal(getLearningSteps({ scene, run }).length, run.result)
})
