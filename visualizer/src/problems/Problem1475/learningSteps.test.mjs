import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeInputs, getLearningSteps, discountSources, PHASE_OF } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sample = buildTrace([7, 3, 5, 1, 6, 4])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const answer = result => `[${result.join(', ')}]`

test('stages appear in the required order and the walkthrough reads the trace', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  for (const id of Object.keys(edgeInputs)) assert.ok(requirements.includes(id), id)
})

test('every scene yields at least one beat, and text beats are 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase, one per frame', () => {
  for (const [id, phase] of Object.entries(PHASE_OF)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    const frames = sample.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  const onlyRising = buildTrace([1, 2, 3])
  const skipped = getLearningSteps({ scene: { id: 'apply-discount', title: 'Apply' }, run: onlyRising })
  assert.equal(skipped.length, 1)
  assert.equal(skipped[0].step, undefined)
})

test('edge-case scenes state the answer their fixed input produces', () => {
  for (const [id, prices] of Object.entries(edgeInputs)) {
    const trace = buildTrace(prices)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beat.narration.includes(answer(trace.result)), `${id}: ${answer(trace.result)}`)
  }
})

test('the mixed example gives the answer its expected-result scene states', () => {
  const [beat] = getLearningSteps({ scene: { id: 'expected-result', title: 'Expected' }, run: sample })
  assert.ok(beat.narration.includes(answer(sample.result)))
  assert.deepEqual(sample.result, [4, 2, 4, 1, 2, 4])
})

test('discount sources explain each discounted position', () => {
  assert.deepEqual(discountSources(sample), { 0: 1, 1: 3, 2: 3, 4: 5 })
})
