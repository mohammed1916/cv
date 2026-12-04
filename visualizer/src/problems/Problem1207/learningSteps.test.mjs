import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, tally, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = arr => ({ input: { arr }, ...buildTrace({ arr }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-single-value', 'edge-zero-negative', 'edge-clash', 'edge-empty']) assert.ok(requirements.includes(id), id)
})

test('every scene yields at least one narrated beat for the current run', () => {
  const current = run([3, 3, 3, 5, 5, 8])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 3, 3, 5, 5, 8])
  const build = getLearningSteps({ scene: { id: 'build-counts', title: 'Count' }, run: current })
  assert.ok(build.every(beat => ['init-map', 'select', 'read', 'write'].includes(beat.step.kind)))
  assert.ok(build.some(beat => beat.step.kind === 'write'))
  const check = getLearningSteps({ scene: { id: 'check-claims', title: 'Check' }, run: current })
  assert.ok(check.every(beat => ['init-set', 'select-count', 'check-free', 'claim'].includes(beat.step.kind)))
})

test('clash-return shows the clash beat only when the input has a clash', () => {
  const clashing = getLearningSteps({ scene: { id: 'clash-return', title: 'Return false' }, run: run(edgeExamples.clash) })
  assert.ok(clashing.every(beat => beat.step.kind === 'clash'))
  assert.equal(clashing.length, 1)
  const clear = getLearningSteps({ scene: { id: 'clash-return', title: 'Return false' }, run: run(edgeExamples.single) })
  assert.equal(clear.length, 1)
  assert.equal(clear[0].step, undefined)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(tally(edgeExamples.single).unique, true)
  assert.equal(tally(edgeExamples.zeroNegative).unique, true)
  assert.equal(tally(edgeExamples.clash).unique, false)
  assert.equal(buildTrace({ arr: edgeExamples.clash }).result, false)
  assert.equal(buildTrace({ arr: edgeExamples.zeroNegative }).result, true)
  assert.equal(buildTrace({ arr: edgeExamples.single }).result, true)
})
