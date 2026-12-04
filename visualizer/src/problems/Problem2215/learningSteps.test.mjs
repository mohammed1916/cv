import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, answerOf, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage counts match the migration contract', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.equal(guide.stages.find(stage => stage.id === 'problem').scenes.length, 2)
  assert.equal(count('requirements'), 9)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 3)
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('there are six authored example inputs', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
})

test('every scene yields narrated beats of two to four sentences', () => {
  const current = run({ nums1: [3, 3, 5, 1], nums2: [5, 8, 8] })
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = run({ nums1: [3, 3, 5, 1], nums2: [5, 8, 8] })
  for (const id of ['sets', 'compare', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === id), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'compare', title: 'c' }, run: current }).length, 2)
})

test('walkthrough beats cover every trace frame', () => {
  const current = run({ nums1: [3, 3, 5, 1], nums2: [5, 8, 8] })
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walk' }, run: current })
  assert.equal(beats.length, current.frames.length)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.deepEqual(answerOf(edgeExamples.identical), [[], []])
  assert.deepEqual(answerOf(edgeExamples.disjoint), [[0, 4], [7, 9]])
  assert.deepEqual(answerOf(edgeExamples.subset), [[], [1, 8]])
  assert.deepEqual(answerOf(edgeExamples.single), [[9], [0]])
  assert.deepEqual(answerOf(edgeExamples.repeats), [[2, 5], [1]])
  assert.deepEqual(answerOf(edgeExamples.boundary), [[4], [2]])
})
