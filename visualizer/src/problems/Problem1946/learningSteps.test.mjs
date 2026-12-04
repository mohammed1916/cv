import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, expectedAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const edgeScenes = guide.stages.find(stage => stage.id === 'requirements').scenes.filter(scene => scene.id.startsWith('edge-'))

test('examples stay within the authored limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every requirement edge scene yields its own beat', () => {
  assert.ok(edgeScenes.length >= 6)
  for (const scene of edgeScenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.stopDecrease) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].title && beats[0].narration, scene.id)
  }
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.stopDecrease)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation beats come from frames of the matching phase', () => {
  const current = run(edgeExamples.stopDecrease)
  for (const id of ['find', 'mutate', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, id, id)
    }
    const expected = current.frames.filter(frame => frame.phase === id).length
    if (expected) assert.equal(beats.length, expected, id)
  }
})

test('the mutate scene shows the stop beat when a decrease ends the block', () => {
  const beats = getLearningSteps({ scene: { id: 'mutate', title: 'Mutate' }, run: run(edgeExamples.stopDecrease) })
  assert.ok(beats.some(beat => beat.title.startsWith('Stop at position')))
})

test('the mutate scene explains that nothing changes when no digit can improve', () => {
  const beats = getLearningSteps({ scene: { id: 'mutate', title: 'Mutate' }, run: run(edgeExamples.noRaise) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('example inputs produce the answers the scenes describe', () => {
  for (const [name, expected] of Object.entries(expectedAnswers)) {
    assert.equal(buildTrace(edgeExamples[name]).result, expected, name)
  }
})
