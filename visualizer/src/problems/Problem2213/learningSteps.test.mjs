import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = spec => ({ input: spec, ...buildTrace(spec) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const current = run({ s: 'babacc', queryCharacters: 'bcb', queryIndices: [1, 3, 3] })

test('six authored edge examples, each a valid input', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const spec of values) assert.doesNotThrow(() => parseInput(JSON.stringify(spec)))
})

test('requirements stage has one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'update-rule')
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('stage scene counts match the required layout', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.source === 'algorithm-trace-filtered') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw beats only from their trace phase', () => {
  const phases = { 'update-query': 'query', 'scan-runs': 'scan', 'collect-answer': 'done' }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step.phase === phases[scene.id]), scene.id)
    assert.ok(beats.every(beat => sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4), scene.id)
  }
})

test('walkthrough covers every trace frame', () => {
  const beats = getLearningSteps({ scene: stage('walkthrough').scenes?.[0] ?? { id: 'walkthrough', title: 'Walkthrough', source: 'algorithm-trace' }, run: current })
  assert.equal(beats.length, current.frames.length)
})

test('edge scenes describe answers the trace actually produces', () => {
  assert.deepEqual(buildTrace(edgeExamples.sameLetter).result, [4])
  assert.deepEqual(buildTrace(edgeExamples.single).result, [1])
  assert.deepEqual(buildTrace(edgeExamples.join).result, [3])
  assert.deepEqual(buildTrace(edgeExamples.split).result, [2, 5])
  assert.deepEqual(buildTrace(edgeExamples.shrink).result, [1])
  assert.deepEqual(buildTrace(edgeExamples.tie).result, [2])
})
