import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const ids = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  for (const id of ['edge-identity', 'edge-zero-digit', 'edge-equal-mapped', 'edge-repeated', 'edge-leading-zero', 'edge-reordered', 'edge-single-number', 'edge-largest']) {
    assert.ok(ids.includes(id), id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  const current = run(edgeExamples.repeated)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.leadingZero)
  const map = getLearningSteps({ scene: { id: 'map-digits', title: 'Map' }, run: current })
  assert.ok(map.length >= 1 && map.every(beat => beat.step.phase === 'map'))
  const sort = getLearningSteps({ scene: { id: 'sort-order', title: 'Sort' }, run: current })
  assert.ok(sort.length >= 1 && sort.every(beat => beat.step.phase === 'sort'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.ok(done.length >= 1 && done.every(beat => beat.step.phase === 'done'))
})

test('edge-case examples give the answers the algorithm computes', () => {
  assert.deepEqual(buildTrace(edgeExamples.identity).result, [123, 456, 789])
  assert.deepEqual(buildTrace(edgeExamples.zeroDigit).result, [0, 5, 10])
  assert.deepEqual(buildTrace(edgeExamples.equalMapped).result, [5, 0, 7])
  assert.deepEqual(buildTrace(edgeExamples.repeated).result, [4, 4, 40])
  assert.deepEqual(buildTrace(edgeExamples.leadingZero).result, [17, 3])
  assert.deepEqual(buildTrace(edgeExamples.single).result, [99999])
})

test('authored examples stay within the visualizer limits', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const example of Object.values(edgeExamples)) {
    assert.equal(example.mapping.length, 10)
    assert.ok(example.nums.length >= 1 && example.nums.length <= 8)
  }
})
