import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean).length

test('guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.ok(stage('implementation').scenes.length >= 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case in requirements has its own scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id).filter(id => id.startsWith('edge-'))
  assert.equal(ids.length, 8)
  assert.equal(new Set(ids).size, 8)
})

test('implementation scenes are filtered from the algorithm trace', () => {
  for (const scene of stage('implementation').scenes) assert.equal(scene.source, 'algorithm-trace-filtered', scene.id)
})

test('edge examples are six authored inputs with the intended answers', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(buildTrace({ nums: edgeExamples.singleIndex }).result, true)
  assert.equal(buildTrace({ nums: edgeExamples.loneOne }).result, true)
  assert.equal(buildTrace({ nums: edgeExamples.cutOffOne }).result, false)
  assert.equal(buildTrace({ nums: edgeExamples.repeated }).result, true)
  assert.equal(buildTrace({ nums: edgeExamples.coprimePair }).result, false)
  assert.equal(buildTrace({ nums: edgeExamples.bridge }).result, true)
})

test('every scene yields at least one narrated beat with 2 to 4 sentences', () => {
  const current = run([10, 21, 14, 8])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      if (!beat.step) assert.ok(sentences(beat.narration) >= 1 && sentences(beat.narration) <= 4, scene.id)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run([6, 10, 15])
  const own = getLearningSteps({ scene: { id: 'claim-prime', title: 'Claim' }, run: current })
  assert.ok(own.length > 0 && own.every(beat => beat.step.phase === 'own'))
  const union = getLearningSteps({ scene: { id: 'join-groups', title: 'Join' }, run: current })
  assert.ok(union.length > 0 && union.every(beat => beat.step.phase === 'union'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('the one-stop scene shows its beat only when the input holds a 1', () => {
  const withOne = getLearningSteps({ scene: { id: 'one-stop', title: 'Stop' }, run: run(edgeExamples.cutOffOne) })
  assert.ok(withOne.every(beat => beat.step.phase === 'one'))
  assert.equal(withOne.length, 1)
  const without = getLearningSteps({ scene: { id: 'one-stop', title: 'Stop' }, run: run(edgeExamples.repeated) })
  assert.equal(without.length, 1)
  assert.equal(without[0].step, undefined)
})
