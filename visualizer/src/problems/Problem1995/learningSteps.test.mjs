import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_EXAMPLE, answerOf, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenesOf = id => stage(id).scenes
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Independent expected answers for the authored examples (checked against the scene narration below).
const EXPECTED = { smallest: 1, repeated: 8, noTriple: 0, laterNotEarlier: 1, manyTriples: 2, bounds: 1 }

test('stage counts follow the guided-learning contract', () => {
  assert.equal(scenesOf('problem').length, 2)
  const edges = scenesOf('requirements').filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edges.length >= 8, 'at least eight edge-case scenes')
  assert.equal(edges.length, JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases.length)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.deepEqual(scenesOf('implementation').map(scene => scene.id), ['start', 'target', 'match', 'done'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene yields a narrated beat of two to four sentences', () => {
  const current = buildTrace([1, 1, 2, 2, 4])
  for (const scene of scenesOf('requirements').filter(s => s.id.startsWith('edge-'))) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the trace frames with the matching phase', () => {
  const current = buildTrace([1, 1, 2, 2, 4])
  for (const scene of scenesOf('implementation')) {
    const beats = getLearningSteps({ scene, run: current })
    const frames = current.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i], scene.id)
      assert.equal(beat.step.phase, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    })
  }
  assert.equal(getLearningSteps({ scene: { id: 'match', title: 'Count' }, run: current }).length, 2)
})

test('a match scene with no matching triple yields one fallback beat without a step', () => {
  const none = buildTrace(edgeExamples.noTriple)
  const beats = getLearningSteps({ scene: { id: 'match', title: 'Count' }, run: none })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('authored examples are at most six and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [key, nums] of Object.entries(edgeExamples)) {
    assert.equal(answerOf(nums), EXPECTED[key], key)
    assert.equal(buildTrace(nums).result, EXPECTED[key], key)
  }
  for (const [sceneId, key] of Object.entries(EDGE_EXAMPLE)) {
    const [beat] = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: null })
    assert.ok(beat.narration.includes(`the answer is ${EXPECTED[key]}.`), sceneId)
  }
})
