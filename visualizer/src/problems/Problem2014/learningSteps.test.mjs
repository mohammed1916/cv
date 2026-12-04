import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, answerOf } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement edge case has its own scene, and every edge scene yields a beat', () => {
  const requirements = stage('requirements').scenes
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  assert.equal(new Set(edgeScenes.map(scene => scene.id)).size, edgeScenes.length)
  for (const scene of edgeScenes) {
    const beats = getLearningSteps({ scene, run: null })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
    assert.ok(sentences(beats[0].narration) >= 2 && sentences(beats[0].narration) <= 4, scene.id)
  }
})

test('every non-trace scene yields a narrated beat with a title', () => {
  const current = run({ s: 'aabbab', k: 2 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || stage('implementation').scenes.includes(scene)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the trace frames with the same phase', () => {
  const current = run({ s: 'aabbab', k: 2 })
  for (const scene of stage('implementation').scenes) {
    const expected = current.frames.filter(frame => frame.phase === scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, Math.max(1, expected.length), scene.id)
    if (expected.length) {
      assert.deepEqual(beats.map(beat => beat.step), expected, scene.id)
    }
  }
  const extend = getLearningSteps({ scene: { id: 'extend', title: 'Extend' }, run: current })
  assert.ok(extend.length >= 1 && extend.every(beat => beat.step.phase === 'extend'))
})

test('implementation scenes fall back to one beat when the input has no usable letters', () => {
  const empty = run(edgeExamples.none)
  const beats = getLearningSteps({ scene: { id: 'extend', title: 'Extend' }, run: empty })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.equal(answerOf(edgeExamples.none), '')
  assert.equal(answerOf(edgeExamples.short), '')
  assert.equal(answerOf(edgeExamples.tieLargest), 'b')
  assert.equal(answerOf(edgeExamples.repeatedLetters), 'aa')
  assert.equal(answerOf(edgeExamples.exactK), 'a')
  assert.equal(answerOf(edgeExamples.order), 'ab')
  const tie = getLearningSteps({ scene: { id: 'edge-tie-largest', title: 'Tie' }, run: null })[0].narration
  assert.ok(tie.includes('"b"'))
  const order = getLearningSteps({ scene: { id: 'edge-order', title: 'Order' }, run: null })[0].narration
  assert.ok(order.includes('The answer is "ab".'))
  const none = getLearningSteps({ scene: { id: 'edge-none-usable', title: 'None' }, run: null })[0].narration
  assert.ok(none.includes('The answer is the empty string.'))
})

test('examples stay within the six-input limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
