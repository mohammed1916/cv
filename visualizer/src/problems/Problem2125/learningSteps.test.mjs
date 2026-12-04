import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, answerOf } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = bank => ({ input: { bank }, ...buildTrace({ bank }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.ok(requirements.includes('beam-rule'))
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run(edgeExamples.manyDevices)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge-case examples give the answers their scenes describe', () => {
  assert.equal(answerOf(edgeExamples.singleCell), 0)
  assert.equal(answerOf(edgeExamples.noDevices), 0)
  assert.equal(answerOf(edgeExamples.gapCrossing), 1)
  assert.equal(answerOf(edgeExamples.emptyEnds), 4)
  assert.equal(answerOf(edgeExamples.manyDevices), 6)
  assert.equal(answerOf(edgeExamples.twoRows), 1)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.manyDevices)
  const count = getLearningSteps({ scene: { id: 'count', title: 'Count' }, run: current })
  assert.ok(count.length >= 1 && count.every(beat => beat.step.phase === 'count'))
  const skip = getLearningSteps({ scene: { id: 'skip', title: 'Skip' }, run: current })
  assert.ok(skip.length >= 1 && skip.every(beat => beat.step.phase === 'skip'))
  const pair = getLearningSteps({ scene: { id: 'pair', title: 'Pair' }, run: current })
  assert.ok(pair.length >= 1 && pair.every(beat => beat.step.phase === 'pair'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scenes fall back to text when no frame matches', () => {
  const single = run(edgeExamples.singleCell)
  const pair = getLearningSteps({ scene: { id: 'pair', title: 'Pair' }, run: single })
  assert.equal(pair.length, 1)
  assert.equal(pair[0].step, undefined)
  assert.ok(pair[0].narration.length > 0)
})
