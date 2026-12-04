import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const scenes = stages.flatMap(s => s.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage order and scene counts follow the guided format', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('implementation scenes are filtered from the trace', () => {
  for (const scene of stage('implementation').scenes) assert.equal(scene.source, 'algorithm-trace-filtered', scene.id)
})

test('requirements hold one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids[0], 'keep-rule')
  const edgeScenes = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  assert.equal(guide.edgeCases.length, 8)
})

test('legacy story guide keys are kept', () => {
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) {
    assert.ok(key in guide, key)
  }
})

test('edge-case examples produce the answers their scenes state', () => {
  const expected = { beautifulPairs: 0, equalRun: 2, allEqual: 5, singleValue: 1, trailingValue: 1, zeroMix: 2 }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [name, nums] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace({ nums }).result, expected[name], name)
    assert.doesNotThrow(() => parseInput(JSON.stringify(nums)), name)
  }
})

test('every non-walkthrough scene yields narrated beats of two to four sentences', () => {
  const current = run([3, 3, 3, 4, 6])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.source === 'algorithm-trace-filtered') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      if (!beat.step) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, `${scene.id}: ${beat.narration}`)
    }
  }
})

test('implementation beats come from the frames of their phase', () => {
  const current = run([3, 3, 3, 4, 6])
  const scan = getLearningSteps({ scene: { id: 'scan-values', title: 'Scan' }, run: current })
  assert.equal(scan.length, current.frames.filter(f => f.phase === 'scan').length)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.ok(done.every(beat => beat.step.phase === 'done'))
})

test('parity-fix shows a fallback when the input never leaves an odd kept list', () => {
  const even = run([2, 5, 2, 5])
  const beats = getLearningSteps({ scene: { id: 'parity-fix', title: 'Parity' }, run: even })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  const odd = getLearningSteps({ scene: { id: 'parity-fix', title: 'Parity' }, run: run(edgeExamples.trailingValue) })
  assert.ok(odd.length >= 1 && odd.every(beat => beat.step.phase === 'parity'))
})
