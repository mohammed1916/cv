import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, answerFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const requirementScenes = stage('requirements').scenes
const implementationScenes = stage('implementation').scenes
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('the requirements stage has the rule scene and eight edge-case scenes', () => {
  assert.equal(requirementScenes.length, 9)
  assert.equal(requirementScenes.filter(s => s.id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of requirementScenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.single) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(b => b.title && b.narration), scene.id)
  }
})

test('edge examples give the answers the narration states', () => {
  assert.equal(buildTrace({ nums: edgeExamples.single }).result, -1)
  assert.equal(buildTrace({ nums: edgeExamples.equal }).result, 0)
  assert.equal(buildTrace({ nums: edgeExamples.ascending }).result, -8)
  assert.equal(buildTrace({ nums: edgeExamples.descending }).result, 4)
  assert.equal(buildTrace({ nums: edgeExamples.negativeAndZero }).result, -14)
  assert.equal(buildTrace({ nums: edgeExamples.wideRange }).result, -100000)
  assert.equal(answerFor(edgeExamples.ascending), -8)
  assert.ok(Object.values(edgeExamples).every(v => v.length % 3 === 0 && v.length <= 18))
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const current = run([7, 9, 5, 8, 1, 3])
  for (const scene of implementationScenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.step, scene.id)
      assert.equal(beat.step.phase, scene.id)
      assert.ok(current.frames.includes(beat.step))
      assert.ok(beat.narration.length > 0)
    }
  }
})

test('implementation beats fall back to text when there is no run', () => {
  const beats = getLearningSteps({ scene: implementationScenes[0], run: null })
  assert.deepEqual(beats, [])
})
