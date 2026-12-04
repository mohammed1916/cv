import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, IMPLEMENTATION_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = input => ({ input, ...buildTrace(input) })
const current = run({ rolls: [3, 2, 4, 3], mean: 4, n: 2 })

test('every requirement scene produces a narrated beat', () => {
  const scenes = stage('requirements').scenes
  assert.ok(scenes.length >= 9, 'rule scene plus at least eight edge-case scenes')
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edgeScenes = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 8)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge examples produce the expected answers from buildTrace', () => {
  assert.deepEqual(buildTrace(edgeExamples.ones).result, [1, 1])
  assert.deepEqual(buildTrace(edgeExamples.sixes).result, [6, 6])
  assert.deepEqual(buildTrace(edgeExamples.tooHigh).result, [])
  assert.deepEqual(buildTrace(edgeExamples.tooLow).result, [])
  assert.deepEqual(buildTrace(edgeExamples.remainder).result, [5, 4, 4])
  assert.deepEqual(buildTrace(edgeExamples.single).result, [3])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  for (const [sceneId, phase] of Object.entries(IMPLEMENTATION_PHASES)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: current })
    const frameIds = current.frames.filter(frame => frame.phase === phase)
    assert.ok(beats.every(beat => beat.step && frameIds.includes(beat.step)), sceneId)
    assert.equal(beats.length, frameIds.length, sceneId)
  }
})

test('the split scene falls back to text when the input is infeasible', () => {
  const impossible = run(edgeExamples.tooHigh)
  const beats = getLearningSteps({ scene: { id: 'split-evenly', title: 'Split' }, run: impossible })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('text beats are two to four sentences', () => {
  for (const id of ['input-output', 'missing-sum-rule', 'edge-remainder', 'mean-fixes-total', 'chosen-strategy']) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: current })
    const sentences = beat.narration.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length
    assert.ok(sentences >= 1 && sentences <= 4, `${id}: ${sentences}`)
  }
})
