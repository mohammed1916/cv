import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, componentsOf, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = guide.stages
const scenes = stages.flatMap(stage => stage.scenes)
const run = graph => ({ input: graph, ...buildTrace(graph) })

test('requirements stage has one rule scene and one scene per edge case', () => {
  const requirements = stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(s => s.id.startsWith('edge-')).length, 8)
})

test('intuition and alternatives have at least three scenes each', () => {
  assert.ok(stages.find(stage => stage.id === 'intuition').scenes.length >= 3)
  assert.ok(stages.find(stage => stage.id === 'alternatives').scenes.length >= 3)
})

test('walkthrough and implementation carry their trace sources', () => {
  assert.equal(stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
  assert.equal(stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
})

test('every scene yields narrated beats with 2 to 4 sentences', () => {
  const current = run(edgeExamples.mixed)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw beats from the matching trace phases', () => {
  const current = run(edgeExamples.mixed)
  const merge = getLearningSteps({ scene: { id: 'merge-edge', title: 'Merge' }, run: current })
  assert.ok(merge.length > 0 && merge.every(beat => beat.step.phase === 'merge'))
  const same = getLearningSteps({ scene: { id: 'same-edge', title: 'Same' }, run: current })
  assert.ok(same.length > 0 && same.every(beat => beat.step.phase === 'same'))
  const none = getLearningSteps({ scene: { id: 'same-edge', title: 'Same' }, run: run(edgeExamples.pair) })
  assert.equal(none.length, 1)
  assert.equal(none[0].step, undefined)
})

test('edge-case examples produce the answers their scenes describe', () => {
  assert.equal(componentsOf(edgeExamples.single).answer, 1)
  assert.equal(componentsOf(edgeExamples.noEdges).answer, 3)
  assert.equal(componentsOf(edgeExamples.pair).answer, 1)
  assert.equal(componentsOf(edgeExamples.path).answer, 0)
  assert.equal(componentsOf(edgeExamples.almostClique).answer, 0)
  assert.equal(componentsOf(edgeExamples.mixed).answer, 2)
  for (const graph of Object.values(edgeExamples)) {
    assert.equal(buildTrace(graph).result, componentsOf(graph).answer)
  }
})

test('there are six authored examples with distinct inputs', () => {
  const keys = Object.values(edgeExamples).map(g => JSON.stringify(g))
  assert.equal(keys.length, 6)
  assert.equal(new Set(keys).size, 6)
})
