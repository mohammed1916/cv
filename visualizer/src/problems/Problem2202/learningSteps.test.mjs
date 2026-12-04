import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('the guided stages follow the required structure and counts', () => {
  const byId = Object.fromEntries(guide.stages.map(stage => [stage.id, stage]))
  assert.equal(byId.problem.scenes.length, 2)
  assert.equal(byId.requirements.scenes.length, 9)
  assert.ok(byId.intuition.scenes.length >= 3)
  assert.ok(byId.alternatives.scenes.length >= 3)
  assert.equal(byId.selection.scenes.length, 1)
  assert.equal(byId.implementation.source, 'algorithm-trace-filtered')
  assert.equal(byId.implementation.scenes.length, 3)
  assert.equal(byId.walkthrough.source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of [...Object.keys(edgeScenes), 'edge-empty']) assert.ok(requirements.includes(id), id)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run({ nums: [5, 2, 2, 4, 0, 6], k: 4 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.source === 'algorithm-trace-filtered') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run({ nums: [5, 2, 2, 4, 0, 6], k: 4 })
  const scan = getLearningSteps({ scene: { id: 'impl-scan', title: 'Scan' }, run: current })
  assert.ok(scan.length > 0 && scan.every(beat => beat.step.phase === 'scan'))
  const start = getLearningSteps({ scene: { id: 'impl-start', title: 'Start' }, run: current })
  assert.ok(start.every(beat => beat.step.phase === 'start'))
  const done = getLearningSteps({ scene: { id: 'impl-done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('the scan scene explains the skip when the trace has no scan frames', () => {
  const skipped = getLearningSteps({ scene: { id: 'impl-scan', title: 'Scan' }, run: run({ nums: [4], k: 1 }) })
  assert.equal(skipped.length, 1)
  assert.equal(skipped[0].step, undefined)
})

test('authored edge examples produce the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(buildTrace(edgeExamples.noMoves).result, 7)
  assert.equal(buildTrace(edgeExamples.singleOdd).result, -1)
  assert.equal(buildTrace(edgeExamples.singleEven).result, 4)
  assert.equal(buildTrace(edgeExamples.reachOne).result, 8)
  assert.equal(buildTrace(edgeExamples.moreMoves).result, 9)
  assert.equal(buildTrace(edgeExamples.zeroTop).result, 5)
})
