import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = input => buildTrace(input)
const sample = run(edgeExamples.ancestorBlocks)

test('every requirement edge case is its own scene and yields a beat', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  for (const id of ids) {
    assert.ok(EDGE_SCENES[id], id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run(edgeExamples.releaseDescendants)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.id)
    }
  }
  const upgrades = getLearningSteps({ scene: { id: 'upgrade', title: 'Upgrade' }, run: current })
  assert.equal(upgrades.length, 1)
  assert.equal(upgrades[0].step.snapshot.ok, true)
})

test('edge examples produce the answers the scenes describe', () => {
  assert.deepEqual(run(edgeExamples.noLockedDescendant).result, [false])
  assert.deepEqual(run(edgeExamples.ancestorBlocks).result, [true, true, false])
  assert.deepEqual(run(edgeExamples.ownerUnlock).result, [true, false, true])
  assert.deepEqual(run(edgeExamples.lockTwice).result, [true, false, true])
  assert.deepEqual(run(edgeExamples.upgradeLocked).result, [true, true, false])
  assert.deepEqual(run(edgeExamples.releaseDescendants).result, [true, true, true, false])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('requirement scenes in the guide all map to a defined edge scene', () => {
  for (const s of stage('requirements').scenes) assert.ok(EDGE_SCENES[s.id], s.id)
})

test('intuition, alternatives and selection each have at least the required scenes', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
