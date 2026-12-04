import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeResults, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('stage scene counts match the guided tutorial contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes.filter(s => s.id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('each edge example gives the answer its scene describes', () => {
  for (const key of Object.keys(edgeExamples)) {
    assert.deepEqual(buildTrace({ nums: edgeExamples[key] }).result, edgeResults[key], key)
  }
})

test('every non-walkthrough scene yields narrated beats of 1 to 4 sentences', () => {
  const current = run([2, 3, 6, 5])
  const scenes = guide.stages.filter(s => s.source !== 'algorithm-trace').flatMap(s => s.scenes)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      if (!beat.step) {
        const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
        assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
      }
    }
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = run([2, 3, 6])
  const byId = { 'init-stack': 'start', 'merge-pairs': 'merge', 'push-value': 'push', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(byId)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
    }
  }
  const merges = getLearningSteps({ scene: { id: 'merge-pairs', title: 'Merge' }, run: current })
  assert.equal(merges.filter(b => b.step).length, 2)
})

test('a merge scene with no merge says so instead of staying empty', () => {
  const beats = getLearningSteps({ scene: { id: 'merge-pairs', title: 'Merge' }, run: run(edgeExamples.coprime) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.match(beats[0].narration, /does not run/)
})
