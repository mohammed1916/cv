import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, phases } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const byId = Object.fromEntries(stages.map(stage => [stage.id, stage]))
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const inputs = ['2046', '5', '90000', '1111', '13579', '123456789012345678901234567890']

test('stages appear in the required order with the trace walkthrough last', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(byId.walkthrough.source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  assert.ok(byId.requirements.scenes.length >= 8)
  assert.ok(byId.intuition.scenes.length >= 3)
  assert.ok(byId.alternatives.scenes.length >= 3)
  assert.equal(byId.selection.scenes.length, 1)
  assert.deepEqual(byId.implementation.scenes.map(scene => scene.id), phases.map(phase => phase.id))
})

test('every scene yields a beat of two to four sentences for several inputs', () => {
  for (const input of inputs) {
    const run = buildTrace(input)
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} on ${input}`)
      for (const beat of beats) {
        const n = sentenceCount(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} on ${input} has ${n} sentences`)
      }
    }
  }
})

test('edge scenes exist in the requirements stage and have authored example inputs', () => {
  const requirementIds = new Set(byId.requirements.scenes.map(scene => scene.id))
  for (const id of ['only-ones', 'zeros-are-free', 'single-high-digit', 'nine-late', 'length-limit']) {
    assert.ok(requirementIds.has(id), id)
    assert.ok(edgeExamples[id], `example for ${id}`)
    assert.ok(buildTrace(edgeExamples[id]).result >= 1)
  }
  const values = Object.values(edgeExamples)
  assert.equal(new Set(values).size, values.length, 'edge examples are distinct')
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace('90000')
  const scanBeats = getLearningSteps({ scene: { id: 'scan', title: 'Read the digits' }, run })
  const scanFrames = run.frames.filter(frame => frame.phase === 'scan')
  assert.equal(scanBeats.length, scanFrames.length)
  assert.ok(scanBeats.every(beat => beat.step.phase === 'scan'))

  const raiseRun = buildTrace('2046')
  const raiseBeats = getLearningSteps({ scene: { id: 'raise', title: 'Raise the best digit' }, run: raiseRun })
  assert.deepEqual(raiseBeats.map(beat => beat.step.message), raiseRun.frames.filter(f => f.phase === 'raise').map(f => f.message))
  assert.equal(raiseBeats.length, 3)

  const doneBeats = getLearningSteps({ scene: { id: 'done', title: 'Report the layers' }, run: raiseRun })
  assert.equal(doneBeats.length, 1)
  assert.equal(doneBeats[0].step.snapshot.layers.length, 6)
})

test('edge narration names its authored example input', () => {
  const run = buildTrace(edgeExamples['nine-late'])
  const beats = getLearningSteps({ scene: { id: 'nine-late', title: 'Edge' }, run })
  assert.ok(beats[0].narration.includes(edgeExamples['nine-late']))
  assert.equal(run.result, 9)
})
