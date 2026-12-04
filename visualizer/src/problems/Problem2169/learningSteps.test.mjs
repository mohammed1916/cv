import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = pair => buildTrace(pair)

test('requirements stage has the rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('operation-rule'))
  for (const id of ['edge-zero-first', 'edge-zero-second', 'edge-both-zero', 'edge-equal', 'edge-divisor-run', 'edge-unit-step', 'edge-largest-value', 'edge-invalid-input']) {
    assert.ok(ids.includes(id), id)
  }
})

test('every requirement scene yields a narrated beat', () => {
  const current = run({ num1: 9, num2: 4 })
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.zeroFirst).result, 0)
  assert.equal(buildTrace(edgeExamples.bothZero).result, 0)
  assert.equal(buildTrace(edgeExamples.equal).result, 1)
  assert.equal(buildTrace(edgeExamples.divisorRun).result, 4)
  assert.equal(buildTrace(edgeExamples.unitStep).result, 60)
  assert.equal(buildTrace(edgeExamples.largest).result, 6)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('invalid input is rejected by the parser the scene describes', () => {
  assert.throws(() => parseInput('[1,61]'))
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const current = run({ num1: 9, num2: 4 })
  for (const id of ['start', 'step', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === id), id)
  }
  const steps = getLearningSteps({ scene: { id: 'step', title: 'Step' }, run: current })
  assert.equal(steps.length, current.frames.filter(frame => frame.phase === 'step').length)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const zero = run({ num1: 0, num2: 5 })
  const beats = getLearningSteps({ scene: { id: 'step', title: 'Step' }, run: zero })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
