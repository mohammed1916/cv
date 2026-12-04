import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, matchingRemoval } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = input => ({ input, ...buildTrace(input) })

test('requirements stage has a rule scene plus one scene per edge case', () => {
  const scenes = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(scenes.length, 9)
  assert.equal(scenes[0], 'word-rule')
  for (const id of ['edge-single-letter', 'edge-same-length', 'edge-no-shared-letter', 'edge-counted-once', 'edge-letter-order', 'edge-mixed-batch', 'edge-duplicate-starts', 'edge-full-alphabet']) {
    assert.ok(scenes.includes(id), id)
  }
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.mixed) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.sameLength).result, 0)
  assert.equal(buildTrace(edgeExamples.countedOnce).result, 1)
  assert.equal(buildTrace(edgeExamples.rearranged).result, 1)
  assert.equal(buildTrace(edgeExamples.mixed).result, 2)
  assert.equal(buildTrace(edgeExamples.fullAlphabet).result, 1)
})

test('edge examples stay within six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('matching removal names the letter that reaches a start word', () => {
  assert.equal(matchingRemoval(['q'], 'qz'), 'z')
  assert.equal(matchingRemoval(['ba'], 'ab'), null)
  assert.equal(matchingRemoval(['ab', 'ac'], 'abc'), 'b')
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.mixed)
  for (const id of ['encode', 'try', 'match', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    if (beats[0].step) assert.ok(beats.every(beat => beat.step.phase === id), id)
  }
  const tries = getLearningSteps({ scene: { id: 'try', title: 'Try' }, run: current })
  assert.ok(tries.length >= 2)
  assert.ok(tries.every(beat => beat.step.phase === 'try'))
})

test('the match scene shows a match only when the input obtains a target', () => {
  const matched = getLearningSteps({ scene: { id: 'match', title: 'Match' }, run: run(edgeExamples.single) })
  assert.ok(matched.every(beat => beat.step?.phase === 'match'))
  assert.equal(matched.length, 1)
  const unmatched = getLearningSteps({ scene: { id: 'match', title: 'Match' }, run: run(edgeExamples.sameLength) })
  assert.equal(unmatched.length, 1)
  assert.equal(unmatched[0].step, undefined)
})
