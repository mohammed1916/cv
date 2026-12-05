import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, qualifyingLengths, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = (nums, threshold) => ({ input: { nums, threshold }, ...buildTrace({ nums, threshold }) })

test('stage structure matches the guided tutorial contract', () => {
  const counts = Object.fromEntries(guide.stages.map(stage => [stage.id, (stage.scenes ?? []).length]))
  assert.equal(counts.problem, 2)
  assert.equal(counts.requirements, 9)
  assert.ok(counts.intuition >= 3)
  assert.ok(counts.alternatives >= 3)
  assert.equal(counts.selection, 1)
  assert.equal(counts.implementation, 3)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-strict-equality', 'edge-single-element', 'edge-single-large-value', 'edge-full-plateau', 'edge-small-neighbour', 'edge-no-window', 'edge-threshold-floor', 'edge-empty-input']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('there are exactly six authored edge examples', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([3, 8, 2, 9, 5], 7)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = run([3, 8, 2, 9, 5], 7)
  const bounds = getLearningSteps({ scene: { id: 'build-bounds', title: 'Bounds' }, run: current })
  assert.ok(bounds.length > 0 && bounds.every(beat => beat.step.phase === 'bounds'))
  const check = getLearningSteps({ scene: { id: 'check-spans', title: 'Check' }, run: current })
  assert.ok(check.length > 0 && check.every(beat => beat.step.phase === 'check'))
  const result = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.phase, 'done')
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.deepEqual(qualifyingLengths(edgeExamples.strictEqual), [])
  assert.deepEqual(qualifyingLengths(edgeExamples.single), [1])
  assert.deepEqual(qualifyingLengths(edgeExamples.singleLarge), [1])
  assert.deepEqual(qualifyingLengths(edgeExamples.plateau), [4])
  assert.deepEqual(qualifyingLengths(edgeExamples.smallNeighbour), [2])
  assert.deepEqual(qualifyingLengths(edgeExamples.noWindow), [])
})

test('the trace agrees with brute force on every edge example', () => {
  for (const { nums, threshold } of Object.values(edgeExamples)) {
    const lengths = qualifyingLengths({ nums, threshold })
    const expected = lengths.length ? lengths[0] : -1
    assert.equal(buildTrace({ nums, threshold }).result, expected, JSON.stringify({ nums, threshold }))
  }
})
