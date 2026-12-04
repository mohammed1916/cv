import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.includes('rule-prerequisites-first'))
  for (const id of ['edge-no-pairs', 'edge-self-loop', 'edge-two-course-loop', 'edge-chain', 'edge-shared-prerequisite', 'edge-long-cycle', 'edge-cycle-elsewhere', 'edge-empty']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every requirement and text scene yields a narrated beat', () => {
  const current = run(edgeExamples.diamond)
  const textStages = ['requirements', 'intuition', 'alternatives', 'selection']
  for (const scene of guide.stages.filter(stage => textStages.includes(stage.id)).flatMap(stage => stage.scenes)) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected answers through buildTrace', () => {
  assert.equal(buildTrace(edgeExamples.noPairs).result, true)
  assert.equal(buildTrace(edgeExamples.selfLoop).result, false)
  assert.equal(buildTrace(edgeExamples.apartCycle).result, false)
  assert.equal(buildTrace(edgeExamples.chain).result, true)
  assert.equal(buildTrace(edgeExamples.diamond).result, true)
  assert.equal(buildTrace(edgeExamples.longCycle).result, false)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.longCycle)
  const build = getLearningSteps({ scene: { id: 'add-prerequisite', title: 'Add' }, run: current })
  assert.ok(build.length > 0 && build.every(beat => beat.step.phase === 'build'))
  const visit = getLearningSteps({ scene: { id: 'visit-course', title: 'Visit' }, run: current })
  assert.ok(visit.length > 0 && visit.every(beat => beat.step.phase === 'visit'))
  const cycle = getLearningSteps({ scene: { id: 'report-cycle', title: 'Cycle' }, run: current })
  assert.ok(cycle.length > 0 && cycle.every(beat => beat.step.phase === 'cycle'))
})

test('report-cycle falls back to a text beat when the input has no cycle', () => {
  const beats = getLearningSteps({ scene: { id: 'report-cycle', title: 'Cycle' }, run: run(edgeExamples.chain) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
