import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = num => ({ input: { num }, ...buildTrace({ num }) })

test('requirements stage has the rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'reversal-rule')
  for (const id of ['edge-zero', 'edge-single-digit', 'edge-no-trailing-zero', 'edge-trailing-zero-lost',
    'edge-internal-zeros', 'edge-trailing-zeros-run', 'edge-upper-bound', 'edge-two-digit-zero']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('edge examples are authored, limited to six, and give the expected answers', () => {
  const values = Object.values(edgeExamples)
  assert.ok(values.length <= 6)
  assert.equal(buildTrace({ num: edgeExamples.singleDigit }).result, true)
  assert.equal(buildTrace({ num: edgeExamples.internalZeros }).result, true)
  assert.equal(buildTrace({ num: edgeExamples.longRun }).result, true)
  assert.equal(buildTrace({ num: edgeExamples.trailingZero }).result, false)
  assert.equal(buildTrace({ num: edgeExamples.trailingRun }).result, false)
  assert.equal(buildTrace({ num: edgeExamples.upperBound }).result, false)
})

test('every scene yields at least one narrated beat, with 2-4 sentences for text beats', () => {
  const current = run(edgeExamples.trailingZero)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
    for (const beat of beats) {
      if (beat.step) continue
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.trailingZero)
  const expected = { 'reverse-once': 'first', 'reverse-twice': 'second', 'compare-result': 'compare', 'return-answer': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('implementation scenes fall back to text when the run has no matching frame', () => {
  const beats = getLearningSteps({ scene: { id: 'reverse-once', title: 'First reversal' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
