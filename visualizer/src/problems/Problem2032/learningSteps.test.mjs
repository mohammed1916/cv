import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenesOf = id => stage(id).scenes ?? []
const current = buildTrace({ nums1: [1, 1, 3, 2], nums2: [2, 3], nums3: [3] })
const run = { input: { nums1: [1, 1, 3, 2], nums2: [2, 3], nums3: [3] }, ...current }

test('every requirement scene produces at least one narrated beat', () => {
  const requirements = scenesOf('requirements')
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('there are at least eight edge-case scenes, one per edge case', () => {
  const edge = scenesOf('requirements').filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edge.length >= 8, `found ${edge.length}`)
  assert.equal(new Set(edge.map(scene => scene.id)).size, edge.length)
})

test('edge examples produce the expected answers through buildTrace', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [key, { input, expected }] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace(input).result, expected, key)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phases = { 'build-sets': 'start', 'count-arrays': 'count', 'return-answer': 'done' }
  for (const scene of scenesOf('implementation')) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.step, scene.id)
      assert.ok(run.frames.includes(beat.step), scene.id)
      assert.equal(beat.step.phase, phases[scene.id], scene.id)
    }
  }
})

test('implementation scenes fall back to a text beat when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'count-arrays', title: 'Count' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
