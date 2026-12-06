import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, EDGE_EXAMPLE } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const runFor = text => ({ input: text, ...buildTrace(text) })

test('the guided tutorial has the required stage shape', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirements edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edgeScenes = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  for (const id of edgeScenes) assert.ok(EDGE_EXAMPLE[id], id)
})

test('implementation scenes cover each trace phase from the filtered trace', () => {
  const impl = stage('implementation').scenes
  const phases = impl.map(scene => scene.phase)
  assert.deepEqual(phases, ['setup', 'init', 'check', 'mark', 'best', 'done'])
  assert.ok(impl.every(scene => scene.source === 'algorithm-trace-filtered'))
})

test('there are exactly six authored edge examples, distinct from each other', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  assert.equal(new Set(values).size, 6)
  assert.ok(values.every(value => typeof value === 'string' && /^[A-Za-z0-9]+$/.test(value)))
})

test('every scene yields at least one narrated beat with two to four sentences', () => {
  const current = runFor('pqpstst')
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      assert.ok(beat.narration, scene.id)
      if (scene.source) continue
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const current = runFor('pqpstst')
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.phase, scene.id)
    }
  }
})

test('the walkthrough shows every frame of the trace in order', () => {
  const current = runFor('xyyx')
  const beats = getLearningSteps({ scene: stage('walkthrough'), run: current })
  assert.equal(beats.length, current.frames.length)
  assert.deepEqual(beats.map(beat => beat.step), current.frames)
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 'x')
  assert.equal(buildTrace(edgeExamples.allSame).result, 'lllll')
  assert.equal(buildTrace(edgeExamples.noMatch).result, 'p')
  assert.equal(buildTrace(edgeExamples.evenCentre).result, 'xyyx')
  assert.equal(buildTrace(edgeExamples.tie).result, 'pqp')
  assert.equal(buildTrace(edgeExamples.digitsAndCase).result, '7')
})

test('the tie example keeps the earliest of two equally long palindromes', () => {
  const beats = getLearningSteps({ scene: scenes.find(scene => scene.id === 'edge-tie'), run: null })
  assert.ok(beats[0].narration.includes('"pqp"'))
})
