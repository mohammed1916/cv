import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('the requirements stage has the rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('strict-rule'))
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const current = run([3, 8, 1, 8, 5])
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('authored edge examples give the expected answers from buildTrace', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const expected = {
    single: 0,
    allEqual: 0,
    twoDistinct: 0,
    duplicateExtremes: 3,
    negativeMixed: 2,
    extremeRange: 1,
  }
  for (const [name, answer] of Object.entries(expected)) {
    assert.equal(buildTrace({ nums: edgeExamples[name] }).result, answer, name)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 8, 1, 8, 5])
  const bounds = getLearningSteps({ scene: { id: 'bounds-scan', title: 'Bounds' }, run: current })
  assert.ok(bounds.length >= 1)
  assert.ok(bounds.every(beat => beat.step.phase === 'bounds'))
  const checks = getLearningSteps({ scene: { id: 'check-values', title: 'Check' }, run: current })
  assert.equal(checks.length, current.input.nums.length)
  assert.ok(checks.every(beat => beat.step.phase === 'check'))
  const done = getLearningSteps({ scene: { id: 'return-count', title: 'Return' }, run: current })
  assert.ok(done.every(beat => beat.step.phase === 'done'))
})

test('implementation scenes fall back to text when the run has no matching frame', () => {
  const beats = getLearningSteps({ scene: { id: 'return-count', title: 'Return' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
