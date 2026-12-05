import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, windowsOf, answerOf, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = (nums, k) => ({ input: { nums, k }, ...buildTrace({ nums, k }) })

test('stages have the required scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes.filter(s => s.id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.phase), ['slide', 'done'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('edge examples are six authored inputs and match the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(answerOf(edgeExamples.single.nums, edgeExamples.single.k), 9)
  assert.equal(answerOf(edgeExamples.wholeDistinct.nums, edgeExamples.wholeDistinct.k), 6)
  assert.equal(answerOf(edgeExamples.wholeRepeat.nums, edgeExamples.wholeRepeat.k), 0)
  assert.equal(answerOf(edgeExamples.singleWindowK1.nums, edgeExamples.singleWindowK1.k), 8)
  assert.equal(answerOf(edgeExamples.slidePastRepeat.nums, edgeExamples.slidePastRepeat.k), 5)
  assert.equal(answerOf(edgeExamples.laterWins.nums, edgeExamples.laterWins.k), 10)
})

test('windowsOf marks only windows whose values are all distinct', () => {
  const windows = windowsOf([1, 1, 2, 3], 2)
  assert.deepEqual(windows.map(w => w.eligible), [false, true, true])
})

test('every non-trace scene yields a narrated beat', () => {
  const scenes = guide.stages.flatMap(s => s.scenes ?? []).filter(s => !s.phase)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: run([3, 1, 2], 3) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw one beat per matching trace frame', () => {
  const current = run([3, 1, 2, 3], 2)
  const slide = getLearningSteps({ scene: { id: 'slide-window', title: 'Slide' }, run: current })
  assert.equal(slide.length, current.frames.filter(f => f.phase === 'slide').length)
  assert.ok(slide.every(beat => beat.step.phase === 'slide'))
  const done = getLearningSteps({ scene: { id: 'return-best', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('edge-case scenes need no trace run', () => {
  const beats = getLearningSteps({ scene: { id: 'edge-k-equals-length-repeat', title: 'Repeat' } })
  assert.equal(beats.length, 1)
  assert.ok(beats[0].narration.length > 0)
})
