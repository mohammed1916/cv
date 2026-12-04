import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, altitudesOf } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = gain => buildTrace(gain)

test('edge examples are a small authored set', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every requirement edge case has its own scene that yields a beat', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of ['edge-start-highest', 'edge-always-climbing', 'edge-no-change']) assert.ok(ids.includes(id), id)
  assert.ok(ids.length >= 8)
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run([1, -2, 3]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run([2, -5, 4]) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 1 && sentences.length <= 4, scene.id)
    }
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const current = run([3, -1, -4, 2])
  const expected = { 'start-altitude': 'start', 'apply-gain': 'climb', 'record-highest': 'record', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      assert.equal(beat.step.phase, phase, id)
      assert.ok(current.frames.includes(beat.step), id)
    }
  }
  const implementation = stage('implementation').scenes.map(s => s.id)
  assert.deepEqual(implementation, ['start-altitude', 'apply-gain', 'record-highest', 'return-result'])
})

test('edge examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.startHighest).result, 0)
  assert.equal(buildTrace(edgeExamples.alwaysClimbing).result, 6)
  assert.equal(buildTrace(edgeExamples.noChange).result, 0)
  const startScene = getLearningSteps({ scene: { id: 'edge-start-highest', title: 'Start' }, run: run([1]) })
  assert.match(startScene[0].narration, /highest is 0\./)
  const climbScene = getLearningSteps({ scene: { id: 'edge-always-climbing', title: 'Climb' }, run: run([1]) })
  assert.match(climbScene[0].narration, /highest is 6\./)
  const flatScene = getLearningSteps({ scene: { id: 'edge-no-change', title: 'Flat' }, run: run([1]) })
  assert.match(flatScene[0].narration, /highest is 0\./)
  assert.deepEqual(altitudesOf(edgeExamples.startHighest), [0, -2, -5, -4])
})
