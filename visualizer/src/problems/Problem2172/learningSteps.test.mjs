import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const requirementScenes = guide.stages.find(stage => stage.id === 'requirements').scenes

test('requirements stage has a rule scene and one scene per edge case', () => {
  assert.equal(requirementScenes.length, 9)
  const edgeScenes = requirementScenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of requirementScenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.oneSlotPair) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.oneSlotPair).result, 1)
  assert.equal(buildTrace(edgeExamples.spareSlots).result, 2)
  assert.equal(buildTrace(edgeExamples.repeated).result, 6)
  assert.equal(buildTrace(edgeExamples.zeroAnd).result, 0)
  assert.equal(buildTrace(edgeExamples.fullCapacity).result, 6)
  assert.equal(buildTrace(edgeExamples.largest).result, 2)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.fullCapacity)
  const phases = { 'units-setup': 'start', 'mask-transitions': 'mask', 'result-answer': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('implementation scenes fall back to text when there is no run', () => {
  const beats = getLearningSteps({ scene: { id: 'mask-transitions', title: 'Masks' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('every non-trace scene in the guide yields a beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    assert.ok(getLearningSteps({ scene, run: run(edgeExamples.spareSlots) }).length >= 1, scene.id)
  }
})
