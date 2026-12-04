import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run(edgeExamples.mixed)

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge-case examples give the expected answers from buildTrace', () => {
  assert.equal(buildTrace(edgeExamples.minimal).result, 1)
  assert.equal(buildTrace(edgeExamples.identical).result, 4)
  assert.equal(buildTrace(edgeExamples.opposite).result, 0)
  assert.equal(buildTrace(edgeExamples.singleTriple).result, 1)
  assert.equal(buildTrace(edgeExamples.mixed).result, 4)
  assert.equal(buildTrace(edgeExamples.largest).result, 0)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('invalid edge input is rejected by the parser', () => {
  assert.throws(() => parseInput('{"nums1":[0,1,1],"nums2":[0,1,2]}'))
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const expected = { positions: 'start', 'middle-value': 'middle', result: 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const middles = getLearningSteps({ scene: { id: 'middle-value', title: 'm' }, run: current })
  assert.equal(middles.length, edgeExamples.mixed.nums1.length)
})

test('implementation scenes fall back to text without a run', () => {
  for (const id of ['positions', 'middle-value', 'result']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1)
    assert.equal(beats[0].step, undefined)
  }
})

test('all story scenes produce beats', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    assert.ok(getLearningSteps({ scene, run: current }).length >= 1, scene.id)
  }
})
