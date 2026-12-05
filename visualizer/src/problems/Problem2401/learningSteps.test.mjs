import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, longestNiceLength, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const stage = id => guide.stages.find(s => s.id === id)

test('stage scene counts match the guided-learning contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-singleton', 'edge-repeated', 'edge-powers', 'edge-adjacent', 'edge-high-bit', 'edge-several-drops', 'edge-far-share', 'edge-recovery']) {
    assert.ok(ids.includes(id), id)
  }
})

test('every scene yields at least one narrated beat for the current run', () => {
  const current = run([1, 2, 4, 8, 3])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([1, 2, 4, 8, 3])
  const shrink = getLearningSteps({ scene: { id: 'shrink-window', title: 'Shrink' }, run: current })
  assert.ok(shrink.length >= 1)
  assert.ok(shrink.every(beat => beat.step.phase === 'shrink'))
  const grow = getLearningSteps({ scene: { id: 'grow-window', title: 'Grow' }, run: current })
  assert.ok(grow.every(beat => beat.step.phase === 'grow'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('shrink scene explains the empty case when no value clashes', () => {
  const beats = getLearningSteps({ scene: { id: 'shrink-window', title: 'Shrink' }, run: run([17]) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(longestNiceLength(edgeExamples.single), 1)
  assert.equal(longestNiceLength(edgeExamples.repeated), 1)
  assert.equal(longestNiceLength(edgeExamples.powers), 5)
  assert.equal(longestNiceLength(edgeExamples.highBit), 2)
  assert.equal(longestNiceLength(edgeExamples.multiDrop), 4)
  assert.equal(longestNiceLength(edgeExamples.sharedBit), 2)
  assert.equal(buildTrace({ nums: edgeExamples.multiDrop }).result, 4)
  assert.equal(buildTrace({ nums: edgeExamples.highBit }).result, 2)
  assert.equal(buildTrace({ nums: edgeExamples.sharedBit }).result, 2)
})
