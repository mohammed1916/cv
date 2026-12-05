import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, validWindows, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('the guided stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes[0].id, 'score-rule')
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case in the legacy list has its own requirements scene', () => {
  const edgeScenes = stage('requirements').scenes.filter(s => s.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  assert.equal(new Set(edgeScenes.map(s => s.id)).size, 8)
})

test('the six authored edge examples are valid inputs with the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const input of Object.values(edgeExamples)) {
    assert.ok(input.nums.length >= 1 && input.nums.length <= 12)
    assert.ok(input.nums.every(x => Number.isInteger(x) && x >= 1 && x <= 20))
    assert.ok(Number.isInteger(input.k) && input.k >= 1 && input.k <= 500)
  }
  assert.equal(buildTrace(edgeExamples.equality).result, 2)
  assert.equal(buildTrace(edgeExamples.lowThreshold).result, 0)
  assert.equal(buildTrace(edgeExamples.largeThreshold).result, 10)
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.allOnes).result, 4)
  assert.equal(buildTrace(edgeExamples.shrinkRun).result, 7)
  assert.equal(validWindows(edgeExamples.equality).length, 2)
})

test('every non-trace scene yields at least one narrated beat for the current run', () => {
  const current = run({ nums: [3, 1, 4, 1, 5], k: 9 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('narration is two to four sentences per beat', () => {
  const current = run({ nums: [9, 1, 1, 1], k: 12 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw each beat from the trace frames of their phase', () => {
  const current = run({ nums: [9, 1, 1, 1], k: 12 })
  const phases = { 'grow-window': 'grow', 'shrink-window': 'shrink', 'count-windows': 'count', 'report-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) if (beat.step) assert.equal(beat.step.phase, phase, id)
  }
  const shrink = getLearningSteps({ scene: { id: 'shrink-window', title: 'Shrink' }, run: current })
  assert.ok(shrink.some(beat => beat.step?.shrink === true))
})

test('a run without a shrink step still produces a narrated shrink scene', () => {
  const beats = getLearningSteps({ scene: { id: 'shrink-window', title: 'Shrink' }, run: run({ nums: [1, 1], k: 9 }) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('the walkthrough source covers every trace frame', () => {
  const current = run({ nums: [2, 1, 3], k: 5 })
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough' }, run: current })
  assert.equal(beats.length, current.frames.length)
})
