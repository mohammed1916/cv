import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, examplePairs, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('the requirements stage has one rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('rule-equal-divisible'))
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const current = run({ nums: [3, 3, 3, 5, 5, 8], k: 2 })
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields at least one beat', () => {
  const current = run({ nums: [3, 3, 3, 5, 5, 8], k: 2 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ nums: [3, 1, 3, 1, 3], k: 2 })
  const start = getLearningSteps({ scene: { id: 'phase-start', title: 'Start' }, run: current })
  assert.ok(start.every(beat => beat.step.phase === 'start'))
  const pair = getLearningSteps({ scene: { id: 'phase-pair', title: 'Pair' }, run: current })
  assert.equal(pair.length, current.frames.filter(frame => frame.phase === 'pair').length)
  assert.ok(pair.every(beat => beat.step.phase === 'pair'))
  const done = getLearningSteps({ scene: { id: 'phase-done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.ans, current.result)
})

test('implementation scenes fall back to text when there is no run', () => {
  const beats = getLearningSteps({ scene: { id: 'phase-pair', title: 'Pair' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples give the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.distinct).result, 0)
  assert.equal(buildTrace(edgeExamples.indexZero).result, 1)
  assert.equal(buildTrace(edgeExamples.divisorOne).result, 3)
  assert.equal(buildTrace(edgeExamples.nonDivisible).result, 2)
  assert.equal(buildTrace(edgeExamples.kLarger).result, 3)
})

test('edge examples expose the pairs the scan checks', () => {
  const pairs = examplePairs(edgeExamples.nonDivisible)
  assert.equal(pairs.result, 2)
  assert.equal(pairs.pairs.length, 3)
  assert.ok(pairs.pairs.some(pair => pair.i === 1 && pair.j === 2 && !pair.counts))
})
