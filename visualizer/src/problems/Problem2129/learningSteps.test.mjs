import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenesOf = id => stage(id).scenes
const run = title => ({ input: { title }, ...buildTrace({ title }) })

test('requirements stage has a rule scene and one scene per edge case', () => {
  const ids = scenesOf('requirements').map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('length-rule'))
  for (const id of ['edge-one-letter', 'edge-two-letters', 'edge-three-letters', 'edge-single-long-word', 'edge-mixed-case', 'edge-equal-length', 'edge-all-short', 'edge-longest']) {
    assert.ok(ids.includes(id), id)
  }
})

test('every non-walkthrough scene yields a narrated beat of 1 to 4 sentences', () => {
  const current = run('river BEND on a hill')
  for (const stageId of ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation']) {
    for (const scene of scenesOf(stageId)) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) {
        assert.ok(beat.title && beat.narration, scene.id)
        const sentences = beat.narration.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length
        assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
      }
    }
  }
})

test('edge examples produce the expected answers from the trace', () => {
  assert.equal(buildTrace({ title: edgeExamples.oneLetter }).result, 'a i')
  assert.equal(buildTrace({ title: edgeExamples.twoLetters }).result, 'it go')
  assert.equal(buildTrace({ title: edgeExamples.threeLetters }).result, 'The Cat')
  assert.equal(buildTrace({ title: edgeExamples.singleWord }).result, 'Program')
  assert.equal(buildTrace({ title: edgeExamples.mixedCase }).result, 'World Day')
  assert.equal(buildTrace({ title: edgeExamples.longest }).result, `Z${'z'.repeat(99)}`)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('IT Go CAT')
  const short = getLearningSteps({ scene: { id: 'short', title: 'Short' }, run: current })
  assert.ok(short.every(beat => beat.step?.phase === 'short'))
  assert.equal(short.length, 2)
  const long = getLearningSteps({ scene: { id: 'long', title: 'Long' }, run: current })
  assert.ok(long.every(beat => beat.step?.phase === 'long'))
  assert.equal(long.length, 1)
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scenes fall back to text when no frame matches', () => {
  const current = run('IT Go')
  const long = getLearningSteps({ scene: { id: 'long', title: 'Long' }, run: current })
  assert.equal(long.length, 1)
  assert.equal(long[0].step, undefined)
  const split = getLearningSteps({ scene: { id: 'split', title: 'Split' }, run: current })
  assert.equal(split.length, 1)
  assert.equal(split[0].step, undefined)
})
