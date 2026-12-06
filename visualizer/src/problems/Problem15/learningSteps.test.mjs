import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = guide.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: nums, ...buildTrace(nums) })

test('storyGuide keeps its legacy keys and declares every required stage', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['goal', 'strategy', 'phases', 'edgeCases', 'checks', 'inputRules', 'source']) assert.ok(key in legacy, key)
  const ids = stages.map(stage => stage.id)
  assert.deepEqual(ids, ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages[0].scenes.length, 2)
  assert.equal(stages[1].scenes.length, 9)
  assert.equal(stages[1].scenes.filter(scene => scene.id.startsWith('edge-')).length, 8)
  assert.ok(stages[2].scenes.length >= 3)
  assert.ok(stages[3].scenes.length >= 3)
  assert.equal(stages[4].scenes.length, 1)
  assert.equal(stages[5].source, 'algorithm-trace-filtered')
  assert.equal(stages[6].source, 'algorithm-trace')
})

test('every edge-case scene in the requirements stage has its own scene', () => {
  const requirements = stages[1].scenes.map(scene => scene.id)
  for (const id of ['edge-minimum-length', 'edge-no-solution', 'edge-all-zero', 'edge-repeated-values', 'edge-unsorted-mixed-signs', 'edge-zero-member', 'edge-extreme-values', 'edge-short-input']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('there are six authored example inputs, each a valid integer array of at most twelve values', () => {
  const inputs = Object.values(edgeExamples)
  assert.equal(inputs.length, 6)
  for (const nums of inputs) {
    assert.ok(Array.isArray(nums))
    assert.ok(nums.length >= 3 && nums.length <= 12)
    assert.ok(nums.every(value => Number.isInteger(value) && Math.abs(value) <= 100000))
  }
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.deepEqual(buildTrace(edgeExamples.minimum).result, [[-3, -1, 4]])
  assert.deepEqual(buildTrace(edgeExamples.noSolution).result, [])
  assert.deepEqual(buildTrace(edgeExamples.allZero).result, [[0, 0, 0]])
  assert.deepEqual(buildTrace(edgeExamples.repeated).result, [[-2, 1, 1]])
  assert.equal(buildTrace(edgeExamples.mixedUnsorted).result.length, 5)
  assert.equal(buildTrace(edgeExamples.extreme).result.length, 2)
})

test('every text scene yields at least one narrated beat', () => {
  const current = run(edgeExamples.repeated)
  for (const scene of scenes) {
    if (stages.find(stage => stage.scenes?.includes(scene))?.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(edgeExamples.repeated)
  const sort = getLearningSteps({ scene: { id: 'phase-sort', title: 'Sort' }, run: current })
  assert.ok(sort.length >= 1 && sort.every(beat => beat.step.phase === 'sort'))
  const found = getLearningSteps({ scene: { id: 'phase-found', title: 'Found' }, run: current })
  assert.ok(found.length >= 1 && found.every(beat => beat.step.phase === 'found'))
  const none = getLearningSteps({ scene: { id: 'phase-found', title: 'Found' }, run: run(edgeExamples.noSolution) })
  assert.equal(none.length, 1)
  assert.equal(none[0].step, undefined)
})
