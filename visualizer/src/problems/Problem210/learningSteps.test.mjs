import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ numCourses: 4, prerequisites: [[1, 0], [2, 0], [3, 1], [3, 2]] })

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  for (const id of ['prereq-rule', 'edge-single-course', 'edge-no-prerequisites', 'edge-linear-chain', 'edge-several-orders', 'edge-cycle', 'edge-partial-cycle', 'edge-duplicate-pair', 'edge-course-limit']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every scene yields at least one narrated beat for the current run', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected answers', () => {
  assert.deepEqual(buildTrace(edgeExamples.single).result, [0])
  assert.deepEqual(buildTrace(edgeExamples.isolated).result, [0, 1, 2])
  assert.deepEqual(buildTrace(edgeExamples.chain).result, [0, 1, 2])
  assert.deepEqual(buildTrace(edgeExamples.branches).result, [0, 1, 2, 3])
  assert.deepEqual(buildTrace(edgeExamples.cycle).result, [])
  assert.deepEqual(buildTrace(edgeExamples.partial).result, [])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phaseOf = { 'init-state': 'init', 'add-edge': 'build', 'seed-queue': 'seed', 'take-course': 'pop', 'unlock-check': 'relax', 'enqueue-ready': 'enqueue', 'return-answer': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
})

test('implementation scenes fall back to text when no frame matches', () => {
  const single = run(edgeExamples.single)
  const beats = getLearningSteps({ scene: { id: 'add-edge', title: 'Add' }, run: single })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
