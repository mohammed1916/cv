import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.mixed) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('there is one requirement scene per edge case plus the rule scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('prefix-range-rule'))
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('edge examples give the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.zeros).result, 1)
  assert.equal(buildTrace(edgeExamples.rising).result, 1)
  assert.equal(buildTrace(edgeExamples.tooWide).result, 0)
  assert.equal(buildTrace(edgeExamples.mixed).result, 4)
  assert.equal(buildTrace(edgeExamples.large).result, 140001)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.mixed)
  const phases = { 'walk-offsets': 'walk', 'track-extent': 'extent', 'count-starts': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const walk = getLearningSteps({ scene: { id: 'walk-offsets', title: 'Walk' }, run: current })
  assert.equal(walk.length, 1)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'track-extent', title: 'Track' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})

test('every guided scene has a title and the walkthrough uses the trace', () => {
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  for (const scene of scenes) assert.ok(scene.id && scene.title, scene.id)
})
