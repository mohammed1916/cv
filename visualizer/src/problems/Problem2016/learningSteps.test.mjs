import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = nums => buildTrace(nums)

test('requirements stage has one scene per edge case and at least 8 scenes', () => {
  const scenes = stage('requirements').scenes
  assert.ok(scenes.length >= 8)
  for (const scene of scenes) assert.ok(scene.id.startsWith('edge-'), scene.id)
  assert.equal(new Set(scenes.map(s => s.id)).size, scenes.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run([3, 8, 1, 5]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const current = run([3, 8, 1, 5])
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.equal(beat.step.phase, scene.id)
  }
  const scanBeats = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.equal(scanBeats.length, current.frames.filter(f => f.phase === 'scan').length)
})

test('authored examples produce the answers the scenes describe', () => {
  assert.equal(run(edgeExamples.strictDecrease).result, -1)
  assert.equal(run(edgeExamples.allEqual).result, -1)
  assert.equal(run(edgeExamples.equalThenRise).result, 3)
  assert.equal(run(edgeExamples.lateMinimum).result, 5)
  assert.equal(run(edgeExamples.bestNotGlobalMin).result, 5)
  assert.equal(run(edgeExamples.twoEntries).result, 999)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('single-value input is rejected by the parser the scene describes', () => {
  assert.throws(() => parseInput('[5]'))
  const beats = getLearningSteps({ scene: { id: 'edge-single-value', title: 'Single' }, run: run([3, 8]) })
  assert.equal(beats.length, 1)
  assert.match(beats[0].narration, /rejects it/)
})
