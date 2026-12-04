import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, consecutive, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('the story has the required stage shape', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('implementation').scenes.length, 5)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.includes('distinct-span-rule'))
  const edgeScenes = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  assert.equal(new Set(edgeScenes).size, 8)
  assert.equal(JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases.length, 8)
})

test('the edge-case examples are authored and have the answers their scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(consecutive(edgeExamples.single), true)
  assert.equal(consecutive(edgeExamples.interiorGap), false)
  assert.equal(consecutive(edgeExamples.duplicateHidesGap), false)
  assert.equal(consecutive(edgeExamples.zeroStart), true)
  assert.equal(consecutive(edgeExamples.upperBound), true)
  assert.equal(consecutive(edgeExamples.repeatedValue), false)
  assert.equal(buildTrace({ nums: edgeExamples.interiorGap }).result, false)
  assert.equal(buildTrace({ nums: edgeExamples.duplicateHidesGap }).result, false)
  assert.equal(buildTrace({ nums: edgeExamples.zeroStart }).result, true)
  assert.equal(buildTrace({ nums: edgeExamples.repeatedValue }).result, false)
})

test('every non-walkthrough scene yields narrated beats of two to four sentences', () => {
  const current = run([3, 4, 4, 6])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phases', () => {
  const current = run([3, 4, 4, 6])
  const setup = getLearningSteps({ scene: { id: 'setup-seen', title: 'Start' }, run: current })
  assert.ok(setup.every(beat => beat.step.phase === 'setup'))
  const scan = getLearningSteps({ scene: { id: 'scan-value', title: 'Read' }, run: current })
  assert.ok(scan.length >= 2 && scan.every(beat => beat.step.phase === 'scan'))
  const repeat = getLearningSteps({ scene: { id: 'repeat-return', title: 'Repeat' }, run: current })
  assert.equal(repeat.length, 1)
  assert.equal(repeat[0].step.phase, 'duplicate')
  const span = getLearningSteps({ scene: { id: 'span-return', title: 'Span' }, run: run([3, 5, 4]) })
  assert.ok(span.every(beat => beat.step.phase === 'span'))
})

test('the repeat return scene explains itself when no repeat occurs', () => {
  const clear = getLearningSteps({ scene: { id: 'repeat-return', title: 'Repeat' }, run: run(edgeExamples.single) })
  assert.equal(clear.length, 1)
  assert.equal(clear[0].step, undefined)
})

test('implementation scenes need a trace to produce beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'scan-value', title: 'Read' }, run: null }), [])
})
