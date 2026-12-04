import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.ok(requirements.includes('space-rule'))
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run({ s: 'abcdef', spaces: [1, 4] })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge-case examples give the expected answers through buildTrace', () => {
  for (const [key, example] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(example).result, edgeAnswers[key], key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ s: 'abcdef', spaces: [1, 4] })
  const phases = { 'copy-slice': 'slice', 'insert-space': 'space', 'copy-tail': 'tail', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('implementation scenes fall back to text without a run', () => {
  const beats = getLearningSteps({ scene: { id: 'copy-slice', title: 'Copy' } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
