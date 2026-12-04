import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = lights => ({ input: lights, ...buildTrace(lights) })
const IMPLEMENTATION_PHASES = { 'build-events': 'start', 'sweep-brightness': 'sweep', 'new-brightest': 'best', 'return-answer': 'done' }

test('every requirement scene yields a narrated beat, and every edge case has its own scene', () => {
  const requirements = stage('requirements').scenes
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 8, `expected at least 8 edge-case scenes, found ${edgeScenes.length}`)
  assert.ok(requirements.some(scene => scene.id === 'lamp-rule'))
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.tiePeaks) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('the edge-case examples produce the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.zeroRange).result, 4)
  assert.equal(buildTrace(edgeExamples.tiePeaks).result, -1)
  assert.equal(buildTrace(edgeExamples.negativeMix).result, -3)
  assert.equal(buildTrace(edgeExamples.stacked).result, 1)
  assert.equal(buildTrace(edgeExamples.touching).result, 1)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.negativeMix)
  for (const scene of stage('implementation').scenes) {
    const phase = IMPLEMENTATION_PHASES[scene.id]
    assert.ok(phase, `no trace phase for ${scene.id}`)
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, scene.id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), scene.id)
  }
})

test('the expected-answer scene and the intuition scenes narrate without a trace step', () => {
  for (const id of ['input-output', 'expected-answer']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples.single) })
    assert.equal(beats.length, 1)
    assert.equal(beats[0].step, undefined)
  }
})
