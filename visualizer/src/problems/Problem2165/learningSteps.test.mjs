import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = num => ({ input: { num }, ...buildTrace({ num }) })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run(3091) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene in every stage yields a beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run(-4520) })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('edge examples give the expected answers via buildTrace', () => {
  assert.equal(buildTrace({ num: edgeExamples.single }).result, 7)
  assert.equal(buildTrace({ num: edgeExamples.zero }).result, 0)
  assert.equal(buildTrace({ num: edgeExamples.zeroInside }).result, 2004)
  assert.equal(buildTrace({ num: edgeExamples.negative }).result, -5200)
  assert.equal(buildTrace({ num: edgeExamples.repeated }).result, 1222)
  assert.equal(buildTrace({ num: edgeExamples.negativeZeros }).result, -110000000000)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(4002)
  const sort = getLearningSteps({ scene: { id: 'sort-digits', title: 'Sort' }, run: current })
  assert.ok(sort.length >= 1 && sort.every(beat => beat.step.phase === 'sort'))
  const lead = getLearningSteps({ scene: { id: 'choose-lead', title: 'Lead' }, run: current })
  assert.ok(lead.length >= 1 && lead.every(beat => beat.step.phase === 'lead'))
  const done = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.ok(done.length >= 1 && done.every(beat => beat.step.phase === 'done'))
})

test('negative-order uses the negative frame and falls back for positive input', () => {
  const negative = getLearningSteps({ scene: { id: 'negative-order', title: 'Negative' }, run: run(-2050) })
  assert.ok(negative.every(beat => beat.step.phase === 'negative'))
  const positive = getLearningSteps({ scene: { id: 'negative-order', title: 'Negative' }, run: run(2050) })
  assert.equal(positive.length, 1)
  assert.equal(positive[0].step, undefined)
})
