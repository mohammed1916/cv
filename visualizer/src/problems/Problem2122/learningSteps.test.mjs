import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('requirements stage has the rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('pairing-rule'))
  for (const id of ['edge-two-values', 'edge-repeated', 'edge-failed-candidate', 'edge-unsorted', 'edge-odd-gap', 'edge-zero-gap', 'edge-max-value', 'edge-empty']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([1, 2, 3, 5, 6, 7])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.deepEqual(buildTrace({ nums: edgeExamples.pair }).result, [5])
  assert.deepEqual(buildTrace({ nums: edgeExamples.repeated }).result, [2, 2])
  assert.deepEqual(buildTrace({ nums: edgeExamples.failedCandidate }).result, [3, 4, 5])
  assert.deepEqual(buildTrace({ nums: edgeExamples.unsorted }).result, [4, 8])
  assert.deepEqual(buildTrace({ nums: edgeExamples.oddGap }).result, [2, 3])
  assert.deepEqual(buildTrace({ nums: edgeExamples.zeroGap }).result, [6, 6])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('the failed-candidate example really rejects a candidate before it succeeds', () => {
  const trace = buildTrace({ nums: edgeExamples.failedCandidate })
  assert.ok(trace.frames.some(frame => frame.phase === 'fail'))
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.failedCandidate)
  const expected = { 'sort-list': 'sort', 'try-partner': 'candidate', 'pair-up': 'pair', 'dead-end': 'fail', result: 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('dead-end falls back to text when no candidate fails', () => {
  const beats = getLearningSteps({ scene: { id: 'dead-end', title: 'Dead end' }, run: run(edgeExamples.pair) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
