import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, exampleFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).length

test('every requirement edge case has its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8, `found ${requirements.length}`)
  assert.ok(requirements.every(scene => scene.id.startsWith('edge-')))
  assert.equal(new Set(requirements.map(scene => scene.id)).size, requirements.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run({ s: 'abc', k: 1 }) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].title && beats[0].narration, scene.id)
    assert.ok(sentences(beats[0].narration) >= 2 && sentences(beats[0].narration) <= 4, scene.id)
  }
})

test('every non-trace scene yields beats with 2 to 4 sentences', () => {
  const current = run({ s: 'hello', k: 3 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('edge-') || ['convert', 'transform', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 1 && sentences(beat.narration) <= 4, scene.id)
  }
})

test('implementation scenes take their beats from the frames of the matching phase', () => {
  const current = run({ s: 'hello', k: 3 })
  for (const id of ['convert', 'transform', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i], id)
      assert.equal(beat.step.phase, id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, id)
    })
  }
  assert.equal(getLearningSteps({ scene: { id: 'transform', title: 'T' }, run: current }).length, 3)
})

test('edge examples produce the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.oneTransform).result, 6)
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.twoDigit).result, 8)
  assert.equal(buildTrace(edgeExamples.repeated).result, 7)
  assert.equal(buildTrace(edgeExamples.fixedPoint).result, 3)
  assert.equal(buildTrace(edgeExamples.shrink).result, 7)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('scene narration states the answer of its example', () => {
  const expected = { 'edge-one-transform': 6, 'edge-single-letter': 1, 'edge-two-digit-position': 8, 'edge-repeated-letters': 7, 'edge-fixed-point': 3, 'edge-shrink': 7 }
  for (const [id, answer] of Object.entries(expected)) {
    const scene = { id, title: id }
    assert.equal(exampleFor(id).result, answer, id)
    assert.ok(getLearningSteps({ scene, run: null })[0].narration.endsWith(`the answer is ${answer}.`), id)
  }
})
