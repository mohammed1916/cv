import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-smallest-too-heavy', 'edge-equal-mass', 'edge-single-asteroid', 'edge-gap-after-absorbs', 'edge-unsorted-input', 'edge-growing-chain', 'edge-largest-values', 'edge-empty-input']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run({ mass: 6, asteroids: [11, 2, 7, 3] })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ mass: 6, asteroids: [11, 2, 7, 3] })
  const sort = getLearningSteps({ scene: { id: 'sort-asteroids', title: 'Sort' }, run: current })
  assert.ok(sort.length >= 1 && sort.every(beat => beat.step.phase === 'sort'))
  const absorb = getLearningSteps({ scene: { id: 'absorb-asteroid', title: 'Absorb' }, run: current })
  assert.equal(absorb.length, 4)
  assert.ok(absorb.every(beat => beat.step.phase === 'hit'))
  const blocked = getLearningSteps({ scene: { id: 'too-heavy', title: 'Too heavy' }, run: run(edgeExamples.gap) })
  assert.equal(blocked.length, 1)
  assert.equal(blocked[0].step.phase, 'fail')
  const clear = getLearningSteps({ scene: { id: 'too-heavy', title: 'Too heavy' }, run: current })
  assert.equal(clear.length, 1)
  assert.equal(clear[0].step, undefined)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.tooHeavy).result, false)
  assert.equal(buildTrace(edgeExamples.equal).result, true)
  assert.equal(buildTrace(edgeExamples.gap).result, false)
  assert.equal(buildTrace(edgeExamples.unsorted).result, true)
  assert.equal(buildTrace(edgeExamples.chain).result, true)
  assert.equal(buildTrace(edgeExamples.large).result, true)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
