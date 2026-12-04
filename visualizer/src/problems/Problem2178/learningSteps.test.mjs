import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = finalSum => ({ input: { finalSum }, ...buildTrace({ finalSum }) })

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run(28) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('requirements stage has the rule scene plus one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'even-parts-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('edge examples are at most six authored inputs and give the expected answers', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.deepEqual(buildTrace({ finalSum: edgeExamples.odd }).result, [])
  assert.deepEqual(buildTrace({ finalSum: edgeExamples.smallest }).result, [2])
  assert.deepEqual(buildTrace({ finalSum: edgeExamples.singlePart }).result, [4])
  assert.deepEqual(buildTrace({ finalSum: edgeExamples.exactSum }).result, [2, 4, 6])
  assert.deepEqual(buildTrace({ finalSum: edgeExamples.remainder }).result, [2, 6])
  const largest = buildTrace({ finalSum: edgeExamples.largest }).result
  assert.equal(largest.length, 19)
  assert.equal(largest.reduce((a, b) => a + b, 0), edgeExamples.largest)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(28)
  const take = getLearningSteps({ scene: { id: 'take-parts', title: 'Take' }, run: current })
  assert.ok(take.length > 0)
  assert.ok(take.every(beat => beat.step.phase === 'take'))
  const absorb = getLearningSteps({ scene: { id: 'absorb-rest', title: 'Absorb' }, run: current })
  assert.ok(absorb.every(beat => beat.step.phase === 'absorb'))
  const check = getLearningSteps({ scene: { id: 'check-parity', title: 'Check' }, run: current })
  assert.equal(check.length, 1)
  assert.equal(check[0].step.phase, 'check')
})

test('an odd total gives a text beat for the take scene', () => {
  const beats = getLearningSteps({ scene: { id: 'take-parts', title: 'Take' }, run: run(7) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
