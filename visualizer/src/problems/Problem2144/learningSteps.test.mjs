import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, split, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = cost => ({ input: { cost }, ...buildTrace({ cost }) })

test('the requirements stage has a rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const current = run([7, 5, 3, 2, 1])
  for (const scene of guide.stages.find(stage => stage.id === 'requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the expected minimum costs from the trace', () => {
  assert.equal(buildTrace({ cost: edgeExamples.single }).result, 5)
  assert.equal(buildTrace({ cost: edgeExamples.pair }).result, 13)
  assert.equal(buildTrace({ cost: edgeExamples.third }).result, 17)
  assert.equal(buildTrace({ cost: edgeExamples.unsorted }).result, 18)
  assert.equal(buildTrace({ cost: edgeExamples.equal }).result, 24)
  assert.equal(buildTrace({ cost: edgeExamples.large }).result, 101)
  assert.equal(split(edgeExamples.large).total, 101)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([4, 8, 2, 6, 1, 9, 3])
  const implementation = scenes.filter(scene => ['sort-costs', 'pay-candy', 'free-candy', 'return-total'].includes(scene.id))
  assert.equal(implementation.length, 4)
  const phaseOf = { 'sort-costs': 'sort', 'pay-candy': 'pay', 'free-candy': 'free', 'return-total': 'done' }
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phaseOf[scene.id]), scene.id)
  }
})

test('implementation scenes fall back to text when no trace is available', () => {
  const beats = getLearningSteps({ scene: { id: 'free-candy', title: 'Free' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
