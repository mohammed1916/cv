import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeSceneInputs, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: nums, ...buildTrace(nums) })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.filter(scene => scene.id.startsWith('edge-')).length >= 8)
  const current = run([3, 9, 7, 3])
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge-case scene has an example and each example is authored and bounded', () => {
  for (const scene of scenes.filter(s => s.id.startsWith('edge-'))) {
    assert.ok(edgeSceneInputs[scene.id], scene.id)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge examples produce the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.pair).result, 10)
  assert.equal(buildTrace(edgeExamples.equal).result, 0)
  assert.equal(buildTrace(edgeExamples.odd).result, 1)
  assert.equal(buildTrace(edgeExamples.zeros).result, 0)
  assert.equal(buildTrace(edgeExamples.negatives).result, 3)
  assert.equal(buildTrace(edgeExamples.dominant).result, 16)
  assert.equal(buildTrace(edgeSceneInputs['edge-order-independent']).result, 1)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 9, 7, 3])
  const phases = { 'build-halves': 'start', 'group-by-size': 'size', 'closest-partner': 'pair', 'result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
    assert.ok(beats.every(beat => beat.narration.includes(beat.step.message)), id)
  }
})

test('an implementation scene without matching frames falls back to a text beat', () => {
  const beats = getLearningSteps({ scene: { id: 'group-by-size', title: 'Group' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('every trace frame maps to a known phase', () => {
  const trace = buildTrace([1, 2, 3, 4])
  const known = new Set(['start', 'size', 'pair', 'done'])
  assert.ok(trace.frames.every(frame => known.has(frame.phase)))
})
