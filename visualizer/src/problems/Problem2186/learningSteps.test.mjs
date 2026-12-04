import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const stage = id => guide.stages.find(item => item.id === id)
const runOf = (s, t) => ({ input: { s, t }, ...buildTrace({ s, t }) })

test('the requirements stage has the rule scene and eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('rule-gap'))
  for (const id of ids.filter(id => id.startsWith('edge-'))) assert.ok(id)
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat for the current run', () => {
  const current = runOf('night', 'thing')
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples give the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.anagram).result, 0)
  assert.equal(buildTrace(edgeExamples.disjoint).result, 4)
  assert.equal(buildTrace(edgeExamples.single).result, 2)
  assert.equal(buildTrace(edgeExamples.subset).result, 2)
  assert.equal(buildTrace(edgeExamples.repeat).result, 3)
  assert.equal(buildTrace(edgeExamples.longest).result, 32)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = runOf('leetcode', 'coats')
  const expected = { 'build-counts': 'count', 'compare-letters': 'letter', 'return-steps': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('implementation scenes fall back to text when there is no run', () => {
  for (const id of ['build-counts', 'compare-letters', 'return-steps']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1)
    assert.equal(beats[0].step, undefined)
    assert.ok(beats[0].narration)
  }
})

test('the walkthrough stage is sourced from the algorithm trace', () => {
  const walkthrough = guide.stages.find(item => item.id === 'walkthrough')
  assert.equal(walkthrough.source, 'algorithm-trace')
  assert.ok(scenes.length > 0)
})
