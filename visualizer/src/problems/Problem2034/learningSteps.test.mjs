import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = ops => ({ input: ops, ...buildTrace(ops) })

test('every requirement scene, including each edge case, produces a narrated beat', () => {
  const requirements = stage('requirements').scenes
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 8, 'at least 8 edge-case scenes')
  const current = run(edgeExamples.replaceLatest)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples are authored, limited to six, and produce the expected answers', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.deepEqual(buildTrace(edgeExamples.single).result, [7, 7, 7])
  assert.deepEqual(buildTrace(edgeExamples.replaceLatest).result, [3, 4])
  assert.deepEqual(buildTrace(edgeExamples.olderCorrection).result, [6, 2, 6])
  assert.deepEqual(buildTrace(edgeExamples.equalPrices).result, [7, 7, 7])
  assert.deepEqual(buildTrace(edgeExamples.outOfOrder).result, [5])
  assert.deepEqual(buildTrace(edgeExamples.bounds).result, [1000, 1])
})

test('implementation scenes draw their beats from trace frames of the matching phase', () => {
  const current = run(edgeExamples.olderCorrection)
  const phases = { 'impl-start': 'start', 'impl-update': 'update', 'impl-query': 'query', 'impl-done': 'done' }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene: { id: scene.id, title: scene.title }, run: current })
    assert.ok(beats.length >= 1, scene.id)
    const phase = phases[scene.id]
    const matching = current.frames.filter(frame => frame.phase === phase)
    if (matching.length) {
      assert.equal(beats.length, matching.length, scene.id)
      assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), scene.id)
    } else {
      assert.equal(beats[0].step, undefined, scene.id)
    }
  }
  const update = getLearningSteps({ scene: { id: 'impl-update', title: 'Update' }, run: current })
  assert.equal(update.length, 3)
})

test('the implementation fallback is a text beat when no frame matches', () => {
  const noQuery = run([['update', [1, 2]]])
  const beats = getLearningSteps({ scene: { id: 'impl-query', title: 'Query' }, run: noQuery })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('guided scene ids are unique and the walkthrough uses the algorithm trace', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
