import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, EDGE_SCENES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stageScenes = id => guide.stages.find(stage => stage.id === id).scenes ?? []
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = stones => ({ input: stones, ...buildTrace(stones) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stageScenes('requirements').length >= 8)
  assert.ok(stageScenes('intuition').length >= 3)
  assert.ok(stageScenes('alternatives').length >= 3)
  assert.equal(stageScenes('selection').length, 1)
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every scene id is unique', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every edge scene exists in the requirements stage', () => {
  const requirements = stageScenes('requirements').map(scene => scene.id)
  for (const id of EDGE_SCENES) assert.ok(requirements.includes(id), id)
  assert.ok(EDGE_SCENES.length >= 4)
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run([6, 2, 9, 4])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('every edge scene yields a beat for its own example input', () => {
  for (const id of EDGE_SCENES) {
    const key = { 'edge-single-stone': 'single', 'edge-two-stones': 'twoStones', 'edge-equal-stones': 'equal', 'edge-large-ends': 'largeEnds', 'edge-long-row': 'long' }[id]
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples[key]) })
    assert.ok(beats.length >= 1, id)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const stones = [6, 2, 9, 4]
  const current = run(stones)
  const n = stones.length
  const choose = getLearningSteps({ scene: { id: 'phase-choose', title: 'Choose' }, run: current })
  assert.equal(choose.length, n * (n - 1) / 2)
  assert.ok(choose.every(beat => beat.step.phase === 'choose'))
  const base = getLearningSteps({ scene: { id: 'phase-base', title: 'Base' }, run: current })
  assert.ok(base.length === 1 && base.every(beat => beat.step.phase === 'base'))
  const done = getLearningSteps({ scene: { id: 'phase-done', title: 'Done' }, run: current })
  assert.ok(done.length === 1 && done.every(beat => beat.step.phase === 'done'))
})

test('a single stone has no choose step and says so', () => {
  const beats = getLearningSteps({ scene: { id: 'phase-choose', title: 'Choose' }, run: run(edgeExamples.single) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge examples are valid inputs and are distinct', () => {
  const inputs = Object.values(edgeExamples)
  for (const stones of inputs) {
    assert.ok(stones.length >= 1 && stones.length <= 16)
    assert.ok(stones.every(v => Number.isInteger(v) && v >= 1 && v <= 100))
  }
  assert.equal(new Set(inputs.map(s => JSON.stringify(s))).size, inputs.length)
})

test('the two-stone edge scene describes the answer the solver gives', () => {
  assert.equal(buildTrace(edgeExamples.twoStones).result, Math.max(...edgeExamples.twoStones))
  assert.equal(buildTrace(edgeExamples.single).result, 0)
})
