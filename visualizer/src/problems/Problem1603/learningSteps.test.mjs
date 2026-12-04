import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EXAMPLES, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(s => s.id === id).scenes ?? []
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runFor = text => buildTrace(parseInput(text))
const allInputs = [...EXAMPLES, ...Object.values(EDGE_EXAMPLES)]

test('stage counts meet the brief', () => {
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 5)
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every scene yields a beat with 2 to 4 sentences for every input', () => {
  const ids = new Set()
  for (const stage of stages) for (const scene of stage.scenes ?? []) {
    assert.ok(!ids.has(scene.id), `duplicate scene ${scene.id}`)
    ids.add(scene.id)
    for (const input of allInputs) {
      const beats = getLearningSteps({ scene, run: runFor(input) })
      assert.ok(beats.length >= 1, `${scene.id} has no beat for ${input}`)
      for (const beat of beats) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${beat.narration}`)
      }
    }
  }
})

test('edge scenes exist in the requirements stage', () => {
  const ids = scenesOf('requirements').map(s => s.id)
  for (const id of Object.keys(EDGE_EXAMPLES)) assert.ok(ids.includes(id), id)
})

test('implementation beats filter the matching trace frames', () => {
  const run = runFor(EXAMPLES[0])
  const phaseOf = { 'impl-start': 'start', 'impl-check': 'check', 'impl-accept': 'accept', 'impl-reject': 'reject', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const scene = scenesOf('implementation').find(s => s.id === id)
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, Math.max(frames.length, 1), id)
    if (frames.length) beats.forEach((beat, i) => assert.equal(beat.step, frames[i], id))
  }
  const accepts = getLearningSteps({ scene: scenesOf('implementation').find(s => s.id === 'impl-accept'), run })
  assert.equal(accepts.length, run.result.filter(Boolean).length)
  const rejects = getLearningSteps({ scene: scenesOf('implementation').find(s => s.id === 'impl-reject'), run })
  assert.equal(rejects.length, run.result.filter(v => !v).length)
})

test('examples are at most six, unique and distinct from edge inputs', () => {
  assert.ok(EXAMPLES.length <= 6)
  assert.equal(new Set(EXAMPLES).size, EXAMPLES.length)
  for (const edge of Object.values(EDGE_EXAMPLES)) assert.ok(!EXAMPLES.includes(edge), edge)
})
