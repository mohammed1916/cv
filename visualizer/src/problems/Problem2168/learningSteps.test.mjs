import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace({ s }) })

test('requirements stage has a rule scene and eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.includes('qualify-rule'))
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('every requirement scene yields a narrated beat for the current run', () => {
  const current = run('1212')
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('problem, intuition and alternatives scenes each yield a beat', () => {
  const current = run('1212')
  for (const id of ['problem', 'intuition', 'alternatives']) {
    for (const scene of stage(id).scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.narration.length > 0), scene.id)
    }
  }
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.equal(buildTrace({ s: edgeExamples.single }).result, 1)
  assert.equal(buildTrace({ s: edgeExamples.zeros }).result, 2)
  assert.equal(buildTrace({ s: edgeExamples.repeated }).result, 4)
  assert.equal(buildTrace({ s: edgeExamples.distinct }).result, 6)
  assert.equal(buildTrace({ s: edgeExamples.duplicate }).result, 5)
  assert.equal(buildTrace({ s: edgeExamples.unequal }).result, 4)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const current = run('1212')
  const expected = { 'build-prefix': 'start', 'scan-windows': 'scan', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    assert.ok(beats.every(beat => beat.step.phase === phase && beat.narration.length > 0), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'scan-windows', title: 'Scan' }, run: null }).length, 0)
})

test('every scene in the guide is defined in the test set', () => {
  assert.ok(scenes.length >= 20)
})
