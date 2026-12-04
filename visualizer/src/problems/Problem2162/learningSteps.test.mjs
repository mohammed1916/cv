import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const current = { input: edgeExamples.repeated, ...buildTrace(edgeExamples.repeated) }

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('digit-rule'))
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of edges) assert.ok(edgeScenes[id], id)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.id === 'candidate-enumerate' || scene.id === 'cost-price' || scene.id === 'best-keep' || scene.id === 'done-result') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge-case examples give the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.seconds90).result, 10)
  assert.equal(buildTrace(edgeExamples.seconds119).result, 9)
  assert.equal(buildTrace(edgeExamples.leadingZero).result, 6)
  assert.equal(buildTrace(edgeExamples.repeated).result, 17)
  assert.equal(buildTrace(edgeExamples.tiny).result, 4)
  assert.equal(buildTrace(edgeExamples.large).result, 400)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  // The seconds-90 example has both a cheapest candidate (best) and a non-cheapest one (cost).
  const run = { input: edgeExamples.seconds90, ...buildTrace(edgeExamples.seconds90) }
  const expected = { 'candidate-enumerate': 'candidate', 'cost-price': 'cost', 'best-keep': 'best', 'done-result': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
    assert.equal(beats.length, run.frames.filter(frame => frame.phase === phase).length, id)
  }
})

test('implementation scenes fall back to text when no frame matches', () => {
  const noBest = buildTrace({ startAt: 0, moveCost: 1, pushCost: 1, targetSeconds: 1 })
  const beats = getLearningSteps({ scene: { id: 'best-keep', title: 'Keep' }, run: { ...noBest, frames: noBest.frames.filter(frame => frame.phase !== 'best') } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})

test('the walkthrough stage is driven by the algorithm trace', () => {
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
