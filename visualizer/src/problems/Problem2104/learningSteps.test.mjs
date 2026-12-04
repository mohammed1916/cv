import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, bruteRangeSum, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('every requirement edge case has its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  for (const id of ['edge-single-element', 'edge-equal-values', 'edge-tied-extremes', 'edge-strictly-descending', 'edge-strictly-ascending', 'edge-mixed-signs', 'edge-zero-and-negative', 'edge-input-bounds']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([3, -1, 3, 2])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    if (['max-pass', 'min-pass', 'result'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected answers from the trace', () => {
  assert.equal(buildTrace({ nums: edgeExamples.single }).result, 0)
  assert.equal(buildTrace({ nums: edgeExamples.equal }).result, 0)
  assert.equal(buildTrace({ nums: edgeExamples.tied }).result, 12)
  assert.equal(buildTrace({ nums: edgeExamples.descending }).result, 10)
  assert.equal(buildTrace({ nums: edgeExamples.ascending }).result, 2)
  assert.equal(buildTrace({ nums: edgeExamples.mixed }).result, 43)
})

test('the trace matches a brute-force sum over every subarray', () => {
  for (const nums of [...Object.values(edgeExamples), [7, -7, 0, 7, -7, 2], [1000, -1000, 0, 5]]) {
    assert.equal(buildTrace({ nums }).result, bruteRangeSum(nums), JSON.stringify(nums))
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, -1, 3, 2])
  const maxBeats = getLearningSteps({ scene: { id: 'max-pass', title: 'Maxima' }, run: current })
  assert.ok(maxBeats.length > 0)
  assert.ok(maxBeats.every(beat => beat.step.phase === 'max'))
  const minBeats = getLearningSteps({ scene: { id: 'min-pass', title: 'Minima' }, run: current })
  assert.ok(minBeats.length > 0)
  assert.ok(minBeats.every(beat => beat.step.phase === 'min'))
  const resultBeats = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(resultBeats.length, 1)
  assert.equal(resultBeats[0].step.phase, 'done')
})
