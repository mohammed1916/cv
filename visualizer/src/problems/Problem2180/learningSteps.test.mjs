import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, countEven } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = num => ({ input: { num }, ...buildTrace({ num }) })

test('every requirement scene yields a narrated beat', () => {
  const current = run(19)
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('there is one rule scene and one scene per edge case in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.includes('digit-sum-rule'))
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.equal(buildTrace({ num: edgeExamples.smallest }).result, 0)
  assert.equal(buildTrace({ num: edgeExamples.firstEven }).result, 1)
  assert.equal(buildTrace({ num: edgeExamples.nine }).result, 4)
  assert.equal(buildTrace({ num: edgeExamples.powerOfTen }).result, 4)
  assert.equal(buildTrace({ num: edgeExamples.twoDigitSum }).result, 9)
  assert.equal(buildTrace({ num: edgeExamples.cap }).result, 40)
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const num of Object.values(edgeExamples)) assert.equal(countEven(num), buildTrace({ num }).result, String(num))
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(12)
  for (const id of ['start', 'scan', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && (beat.step.phase === id)), id)
  }
  const scans = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.equal(scans.length, 12)
})

test('implementation scenes fall back to text when no run or frames match', () => {
  const beats = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
