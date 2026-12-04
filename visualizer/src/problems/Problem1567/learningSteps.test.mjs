import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(s => s.id === id).scenes ?? []
const allScenes = stages.flatMap(s => s.scenes ?? [])
const run = buildTrace([2, -3, 0, 4, -1, -2, 5])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene in the guide yields at least one beat with a narration of 2 to 4 sentences', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${beat.narration}`)
    }
  }
})

test('stage sizes match the brief', () => {
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 5)
  assert.equal(stages.find(s => s.id === 'walkthrough').source, 'algorithm-trace')
})

test('edge scenes exist for each authored edge example and no two examples match', () => {
  const edgeIds = scenesOf('requirements').map(s => s.id).filter(id => id.startsWith('edge-'))
  assert.deepEqual(edgeIds.sort(), Object.keys(edgeExamples).sort())
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const inputs = Object.values(edgeExamples).map(e => JSON.stringify(e.input))
  assert.equal(new Set(inputs).size, inputs.length)
})

test('edge beats describe their own authored input and the trace answer', () => {
  for (const [id, example] of Object.entries(edgeExamples)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beat.narration.includes(String(buildTrace(example.input).result)), id)
  }
})

test('implementation beats filter the right frames', () => {
  const frames = run.frames
  const expect = { 'impl-start': 'start', 'impl-element': 'element', 'impl-zero': 'zero', 'impl-extend': 'extend', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expect)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const count = frames.filter(f => f.phase === phase).length
    if (count === 0) continue
    assert.equal(beats.length, count, id)
    beats.forEach(beat => assert.equal(beat.step.phase, phase, id))
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-zero', title: 'z' }, run: buildTrace([1, 2]) }).length, 1)
})
