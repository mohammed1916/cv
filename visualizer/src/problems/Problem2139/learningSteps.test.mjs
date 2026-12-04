import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenePlan, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement scene yields a narrated beat', () => {
  const current = run(edgeExamples.oddStart)
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
  assert.equal(stage('requirements').scenes.length, 9)
})

test('narration stays within two to four sentences per beat', () => {
  const current = run(edgeExamples.runOut)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentenceCount(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.noDoublings).result, 6)
  assert.equal(buildTrace(edgeExamples.powerOfTwo).result, 4)
  assert.equal(buildTrace(edgeExamples.oddStart).result, 5)
  assert.equal(buildTrace(edgeExamples.surplus).result, 3)
  assert.equal(buildTrace(edgeExamples.runOut).result, 6)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge-case scenes use examples that exist', () => {
  for (const [sceneId, key] of Object.entries(edgeScenePlan)) {
    assert.ok(edgeExamples[key], `${sceneId} -> ${key}`)
  }
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const current = run(edgeExamples.runOut)
  const halve = getLearningSteps({ scene: { id: 'halve-step', title: 'Undo a doubling' }, run: current })
  assert.ok(halve.length >= 1 && halve.every(beat => beat.step && beat.step.phase === 'halve'))
  assert.ok(halve.every(beat => current.frames.includes(beat.step)))
  const decrement = getLearningSteps({ scene: { id: 'decrement-step', title: 'Undo an increment' }, run: current })
  assert.ok(decrement.length >= 1 && decrement.every(beat => beat.step.phase === 'decrement'))
  const finish = getLearningSteps({ scene: { id: 'finish-step', title: 'Remaining' }, run: current })
  assert.ok(finish.length === 1 && finish[0].step.phase === 'finish')
  const done = getLearningSteps({ scene: { id: 'done-step', title: 'Total' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scenes fall back to text when no frame matches', () => {
  const current = run(edgeExamples.single)
  const finish = getLearningSteps({ scene: { id: 'finish-step', title: 'Remaining' }, run: current })
  assert.equal(finish.length, 1)
  assert.equal(finish[0].step, undefined)
  assert.ok(finish[0].narration)
})

test('the guide keeps the chosen strategy and walkthrough stages', () => {
  assert.deepEqual(stage('selection').scenes.map(scene => scene.id), ['chosen-strategy'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-')).length, 8)
})
