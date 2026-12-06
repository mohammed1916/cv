import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])

test('stage counts match the requirement: 2 problem, 1 rule + 8 edge cases, 3+ intuition, 3+ alternatives, 1 selection', () => {
  const byId = id => guide.stages.find(stage => stage.id === id)
  assert.equal(byId('problem').scenes.length, 2)
  const requirements = byId('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
  assert.ok(byId('intuition').scenes.length >= 3)
  assert.ok(byId('alternatives').scenes.length >= 3)
  assert.equal(byId('selection').scenes.length, 1)
})

test('implementation scenes cover every trace phase and use the filtered trace source', () => {
  const impl = guide.stages.find(stage => stage.id === 'implementation')
  assert.equal(impl.source, 'algorithm-trace-filtered')
  assert.equal(impl.scenes.length, 9)
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every edge case in the requirements stage has its own narrated scene', () => {
  const current = buildTrace('{[{}]}')
  for (const scene of scenes) {
    if (scene.id === 'walkthrough') continue
    const beats = getLearningSteps({ scene, run: { input: '{[{}]}', ...current } })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = { input: '{[]}', ...buildTrace('{[]}') }
  const pushes = getLearningSteps({ scene: { id: 'impl-push', title: 'Push' }, run: current })
  assert.ok(pushes.length >= 1 && pushes.every(beat => beat.step.phase === 'push'))
  const matches = getLearningSteps({ scene: { id: 'impl-match', title: 'Match' }, run: current })
  assert.ok(matches.every(beat => beat.step.phase === 'match'))
})

test('invalid scene shows the reject frame only when the string is rejected', () => {
  const rejected = getLearningSteps({ scene: { id: 'impl-invalid', title: 'Reject' }, run: { input: ']', ...buildTrace(']') } })
  assert.ok(rejected.every(beat => beat.step.phase === 'invalid'))
  const accepted = getLearningSteps({ scene: { id: 'impl-invalid', title: 'Reject' }, run: { input: '()', ...buildTrace('()') } })
  assert.equal(accepted.length, 1)
  assert.equal(accepted[0].step, undefined)
})

test('authored edge examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.empty).result, true)
  assert.equal(buildTrace(edgeExamples.loneCloser).result, false)
  assert.equal(buildTrace(edgeExamples.loneOpener).result, false)
  assert.equal(buildTrace(edgeExamples.typeMismatch).result, false)
  assert.equal(buildTrace(edgeExamples.crossedPairs).result, false)
  assert.equal(buildTrace(edgeExamples.nested).result, true)
  assert.equal(Object.keys(edgeExamples).length, 6)
})
