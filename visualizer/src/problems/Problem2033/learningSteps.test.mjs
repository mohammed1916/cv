import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps, transpose, IMPLEMENTATION_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ grid: [[5, 1], [3, 8]], x: 1 })

test('every edge case in the guide has its own requirement scene', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  const edgeScenesInGuide = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenesInGuide.length, guide.edgeCases.length)
  assert.ok(guide.edgeCases.length >= 8)
  for (const id of edgeScenesInGuide) assert.ok(edgeScenes[id], id)
  assert.ok(requirements.includes('reach-rule'))
})

test('every non-trace scene yields a narrated beat for the current run', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const implementation = stage('implementation').scenes
  assert.equal(implementation.length, new Set(Object.values(IMPLEMENTATION_PHASES)).size)
  for (const scene of implementation) {
    const phase = IMPLEMENTATION_PHASES[scene.id]
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), scene.id)
  }
  const trace = current.frames.map(frame => frame.phase)
  for (const phase of Object.values(IMPLEMENTATION_PHASES)) assert.ok(trace.includes(phase), phase)
})

test('an implementation scene falls back to text when no frame matches', () => {
  const mismatch = run(edgeExamples.mismatch)
  const beats = getLearningSteps({ scene: { id: 'median', title: 'Read the median' }, run: mismatch })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('edge examples produce the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.mismatch).result, -1)
  assert.equal(buildTrace(edgeExamples.allAgree).result, 0)
  assert.equal(buildTrace(edgeExamples.oneCell).result, 0)
  assert.equal(buildTrace(edgeExamples.singleRow).result, 2)
  assert.equal(buildTrace(edgeExamples.unitStep).result, 9)
  assert.equal(buildTrace(edgeExamples.largeStep).result, 1)
  assert.equal(buildTrace(edgeScenes['edge-single-column']).result, 2)
})

test('the even-count scene: both middle targets cost the same', () => {
  const quotients = [1, 3, 5, 8]
  const cost = target => quotients.reduce((sum, q) => sum + Math.abs(q - target), 0)
  assert.equal(cost(3), 9)
  assert.equal(cost(5), 9)
  assert.equal(buildTrace(edgeScenes['edge-even-count']).result, 9)
})

test('transpose swaps rows and columns', () => {
  assert.deepEqual(transpose([[1, 2, 3]]), [[1], [2], [3]])
})

test('the examples count stays within the authored limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
