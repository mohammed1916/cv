import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = num => ({ input: { num }, ...buildTrace({ num }) })

test('requirements stage has the rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(scene => scene.id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run(33) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run(3) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples give the expected answers through buildTrace', () => {
  assert.deepEqual(buildTrace({ num: edgeExamples.zero }).result, [-1, 0, 1])
  assert.deepEqual(buildTrace({ num: edgeExamples.one }).result, [])
  assert.deepEqual(buildTrace({ num: edgeExamples.three }).result, [0, 1, 2])
  assert.deepEqual(buildTrace({ num: edgeExamples.eight }).result, [])
  assert.deepEqual(buildTrace({ num: edgeExamples.largeMultiple }).result, [333332, 333333, 333334])
  assert.deepEqual(buildTrace({ num: edgeExamples.maxDomain }).result, [])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const multiple = run(12)
  const check = getLearningSteps({ scene: { id: 'check-divisible', title: 'Check' }, run: multiple })
  assert.ok(check.length >= 1 && check.every(beat => beat.step.phase === 'check'))
  const build = getLearningSteps({ scene: { id: 'build-triple', title: 'Build' }, run: multiple })
  assert.ok(build.length >= 1 && build.every(beat => beat.step.phase === 'build'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: multiple })
  assert.ok(done.length >= 1 && done.every(beat => beat.step.phase === 'done'))
})

test('build scene falls back to text when the input is not a multiple of three', () => {
  const beats = getLearningSteps({ scene: { id: 'build-triple', title: 'Build' }, run: run(8) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
