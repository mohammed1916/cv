import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, runsFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = prices => ({ input: { prices }, ...buildTrace({ prices }) })

test('the requirements stage has a rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'period-rule')
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const current = run([3, 2, 1, 4])
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields a narrated beat', () => {
  const current = run([9, 8, 7, 4, 3])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.equal(buildTrace({ prices: edgeExamples.single }).result, 1)
  assert.equal(buildTrace({ prices: edgeExamples.fullRun }).result, 10)
  assert.equal(buildTrace({ prices: edgeExamples.equal }).result, 3)
  assert.equal(buildTrace({ prices: edgeExamples.gapAndRise }).result, 5)
  assert.equal(buildTrace({ prices: edgeExamples.restart }).result, 9)
  assert.equal(buildTrace({ prices: edgeExamples.extreme }).result, 4)
  assert.equal(runsFor(edgeExamples.restart).total, 9)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([4, 3, 9, 8, 7])
  for (const phase of ['start', 'extend', 'restart', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.ok(beats.length >= 1, phase)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), phase)
  }
})

test('implementation scenes fall back to text when no frame matches', () => {
  const flat = run([9, 8, 7, 6])
  const restart = getLearningSteps({ scene: { id: 'restart', title: 'Restart' }, run: flat })
  assert.equal(restart.length, 1)
  assert.equal(restart[0].step, undefined)
  assert.ok(restart[0].narration)
  const noRun = getLearningSteps({ scene: { id: 'extend', title: 'Extend' } })
  assert.equal(noRun.length, 1)
  assert.equal(noRun[0].step, undefined)
})
