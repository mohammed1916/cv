import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_SCENE_EXAMPLE, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('the guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('implementation').scenes.length, 5)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('legacy storyGuide keys are kept', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) assert.ok(key in legacy, key)
  assert.equal(legacy.number, '2333')
})

test('every edge-case scene has a unique id and an example or a text beat', () => {
  const edgeScenes = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(new Set(edgeScenes.map(scene => scene.id)).size, 8)
  for (const scene of edgeScenes) {
    if (scene.id === 'edge-empty') continue
    assert.ok(EDGE_SCENE_EXAMPLE[scene.id], scene.id)
  }
})

test('authored examples are complete and each produces the answer its scene states', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(buildTrace(edgeExamples.single).result, 9)
  assert.equal(buildTrace(edgeExamples.noOperations).result, 58)
  assert.equal(buildTrace(edgeExamples.budgetCoversAll).result, 0)
  assert.equal(buildTrace(edgeExamples.tiedLargest).result, 85)
  assert.equal(buildTrace(edgeExamples.zeroDifferences).result, 0)
  assert.equal(buildTrace(edgeExamples.largeGap).result, 1)
  for (const example of Object.values(edgeExamples)) assert.doesNotThrow(() => parseInput(JSON.stringify(example)))
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.tiedLargest)
  for (const scene of scenes) {
    if (['measure-differences', 'probe-threshold', 'cap-at-threshold', 'spend-leftovers', 'return-sum'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run(edgeExamples.tiedLargest)
  const expected = { 'measure-differences': 'setup', 'probe-threshold': 'search', 'cap-at-threshold': 'cap', 'spend-leftovers': 'reduce', 'return-sum': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, `${id}: ${sentences(beat.narration)}`)
    }
  }
  assert.equal(getLearningSteps({ scene: { id: 'measure-differences', title: 'Measure' }, run: null }).length, 0)
})

test('skipped phases still narrate a beat instead of an empty scene', () => {
  const zero = run(edgeExamples.zeroDifferences)
  const probe = getLearningSteps({ scene: { id: 'probe-threshold', title: 'Probe' }, run: zero })
  assert.equal(probe.length, 1)
  assert.equal(probe[0].step, undefined)
  assert.ok(sentences(probe[0].narration) >= 2)
  const spend = getLearningSteps({ scene: { id: 'spend-leftovers', title: 'Spend' }, run: run(edgeExamples.budgetCoversAll) })
  assert.equal(spend.length, 1)
  assert.equal(spend[0].step, undefined)
})
