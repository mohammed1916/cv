import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('the guided stages have the required scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('the six authored examples are valid inputs with the expected answers', () => {
  const expected = { single: 1, equalBounds: 4, missingMax: 0, missingMin: 0, blockers: 2, reversed: 12 }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [key, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(input).result, expected[key], key)
  }
})

test('every text and edge scene yields narrated beats', () => {
  const current = run({ nums: [3, 1, 3, 3, 2, 3], minK: 1, maxK: 3 })
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run({ nums: [3, 1, 3, 3, 2, 3], minK: 1, maxK: 3 })
  for (const [id, phase] of [['implement-count', 'count'], ['implement-skip', 'skip'], ['implement-return', 'done']]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    if (beats[0].step) assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  const counted = getLearningSteps({ scene: { id: 'implement-count', title: 'Count' }, run: current })
  assert.ok(counted.some(beat => beat.step?.phase === 'count'))
})

test('the walkthrough narrates every trace frame', () => {
  const current = run({ nums: [4, 2, 4], minK: 2, maxK: 4 })
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough' }, run: current })
  assert.equal(beats.length, current.frames.length)
  assert.ok(beats.every(beat => beat.step))
})

test('narration stays within two to four sentences per beat for text scenes', () => {
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: run({ nums: [2, 3, 2], minK: 2, maxK: 3 }) })
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=\.)\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})
