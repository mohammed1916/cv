import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const INF = 2147483647
const story = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guide = story.guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = grid => buildTrace(grid)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const current = [[0, INF, -1], [INF, INF, INF], [INF, -1, 0]]

test('legacy storyGuide keys are kept', () => {
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'source']) {
    assert.ok(key in story, key)
  }
  assert.equal(story.number, '286')
})

test('guided stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 6)
})

test('requirements hold one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'distance-rule')
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of ['edge-no-gate', 'edge-walled-room', 'edge-two-gates', 'edge-detour', 'edge-single-column', 'edge-no-empty', 'edge-gate-order', 'edge-malformed']) {
    assert.ok(edges.includes(id), id)
  }
})

test('implementation is filtered from the trace and walkthrough uses the full trace', () => {
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  for (const scene of stage('implementation').scenes) assert.ok(scene.tracePhase, scene.id)
})

test('edgeExamples holds six authored grids that parse and produce the described answers', () => {
  const names = Object.keys(edgeExamples)
  assert.equal(names.length, 6)
  for (const name of names) assert.doesNotThrow(() => parseInput(JSON.stringify(edgeExamples[name])), name)
  assert.deepEqual(run(edgeExamples.noGate).result, edgeExamples.noGate)
  assert.deepEqual(run(edgeExamples.walled).result, [[0, -1, INF]])
  assert.deepEqual(run(edgeExamples.twoGates).result, [[0, 1, 1], [1, 1, 0]])
  assert.deepEqual(run(edgeExamples.detour).result, [[0, -1, 6], [1, -1, 5], [2, 3, 4]])
  assert.deepEqual(run(edgeExamples.column).result, [[1], [0], [1], [2]])
  assert.deepEqual(run(edgeExamples.noEmpty).result, edgeExamples.noEmpty)
})

test('every scene yields narrated beats of two to four sentences', () => {
  const trace = run(current)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: trace })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const trace = run(current)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: trace })
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.tracePhase, scene.id)
    }
  }
  const pops = getLearningSteps({ scene: { id: 'take-cell', title: 'Take' }, run: trace })
  assert.ok(pops.length >= 1 && pops.every(beat => beat.step?.phase === 'pop'))
})

test('implementation scenes without a run return no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'set-distance', title: 'Set' } }), [])
})
