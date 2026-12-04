import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const stage = id => guide.stages.find(s => s.id === id)

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `expected at least 8 edge scenes, got ${edges.length}`)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ['edge-sorted', 'edge-reverse', 'edge-singleton', 'edge-front-maximum', 'edge-one-survivor', 'edge-extremes', 'edge-empty', 'edge-duplicates']) {
    assert.ok(ids.includes(id), id)
  }
})

test('stage counts match the guided structure', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), ['prefix', 'suffix', 'check', 'done'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene yields a narrated beat', () => {
  const current = run([3, 1, 4, 2, 5])
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
    }
  }
})

test('every non-trace scene yields a beat for the current run', () => {
  const current = run([3, 1, 4, 2, 5])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run([3, 1, 4, 2, 5])
  for (const id of ['prefix', 'suffix', 'check', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k], id))
  }
})

test('a single value has no prefix or suffix frames and still yields a beat', () => {
  const single = run(edgeExamples.singleton)
  for (const id of ['prefix', 'suffix']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: single })
    assert.equal(beats.length, 1)
    assert.equal(beats[0].step, undefined)
  }
})

test('authored examples give the counts the edge scenes describe', () => {
  assert.equal(buildTrace({ nums: edgeExamples.sorted }).result, 5)
  assert.equal(buildTrace({ nums: edgeExamples.reverse }).result, 0)
  assert.equal(buildTrace({ nums: edgeExamples.singleton }).result, 1)
  assert.equal(buildTrace({ nums: edgeExamples.frontMaximum }).result, 0)
  assert.equal(buildTrace({ nums: edgeExamples.oneSurvivor }).result, 1)
  assert.equal(buildTrace({ nums: edgeExamples.extremes }).result, 2)
})

test('edge scenes report the same count as the trace for their example', () => {
  const pairs = { 'edge-sorted': 'sorted', 'edge-reverse': 'reverse', 'edge-singleton': 'singleton', 'edge-front-maximum': 'frontMaximum', 'edge-one-survivor': 'oneSurvivor', 'edge-extremes': 'extremes' }
  for (const [id, key] of Object.entries(pairs)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.deepEqual(beat.nums, edgeExamples[key], id)
    assert.equal(beat.result, buildTrace({ nums: edgeExamples[key] }).result, id)
    assert.ok(beat.narration.includes(`count is ${beat.result}`) || beat.narration.includes(`count is ${beat.result}.`), id)
  }
})

test('examples are within the six-example limit and use distinct inputs', () => {
  const values = Object.values(edgeExamples)
  assert.ok(values.length <= 6)
  assert.equal(new Set(values.map(v => JSON.stringify(v))).size, values.length)
})
