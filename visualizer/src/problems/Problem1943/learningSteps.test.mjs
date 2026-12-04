import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const requirementScenes = guide.stages.find(stage => stage.id === 'requirements').scenes
const run = segments => ({ input: { segments }, ...buildTrace({ segments }) })

test('every edge case in the guide has its own requirement scene', () => {
  assert.equal(requirementScenes.length, guide.stages.find(stage => stage.id === 'requirements').scenes.length)
  assert.ok(requirementScenes.length >= 8)
  const edgeCases = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases
  assert.equal(edgeCases.length, requirementScenes.length)
  const ids = new Set(requirementScenes.map(scene => scene.id))
  assert.equal(ids.size, requirementScenes.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  const current = run([[1, 4, 5], [4, 7, 7], [1, 7, 9]])
  for (const scene of requirementScenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run([[1, 4, 5], [4, 7, 7], [1, 7, 9]])
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run: current })
    const frames = current.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], scene.id))
  }
})

test('the sweep writes a piece for each non-gap stretch and the done frame returns the painting', () => {
  const current = run([[1, 3, 2], [5, 8, 4]])
  const sweep = getLearningSteps({ scene: { id: 'sweep', title: 'Sweep' }, run: current })
  assert.ok(sweep.some(beat => beat.step.gap))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.deepEqual(done[0].step.result, [[1, 3, 2], [5, 8, 4]])
})

test('edge examples produce the answers the scenes describe', () => {
  for (const [name, segments] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace({ segments }).result, edgeAnswers[name], name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge example answers match the scene text', () => {
  assert.deepEqual(edgeAnswers.equalSums, [[1, 7, 5]])
  assert.deepEqual(edgeAnswers.gap.length, 2)
  assert.deepEqual(edgeAnswers.touching, [[1, 4, 1], [4, 6, 2]])
})

test('input checks reject the repeated-colour and over-limit cases the scenes describe', () => {
  assert.throws(() => parseInput(JSON.stringify([[1, 3, 2], [4, 6, 2]])))
  assert.throws(() => parseInput(JSON.stringify([[1, 2, 1], [2, 3, 2], [3, 4, 3], [4, 5, 4], [5, 6, 5], [6, 7, 6], [7, 8, 7]])))
  assert.throws(() => parseInput(JSON.stringify([[1, 21, 1]])))
})
