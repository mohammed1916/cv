import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = input => buildTrace(input)

test('stages follow the required structure and scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own requirement scene, and the examples are valid inputs', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-all-on-cycle', 'edge-long-branch', 'edge-simultaneous-leaves', 'edge-minimum-triangle', 'edge-two-tails', 'edge-forked-tail', 'edge-wrong-edge-count', 'edge-disconnected']) assert.ok(ids.includes(id), id)
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const example of Object.values(edgeExamples)) {
    assert.deepEqual(parseInput(JSON.stringify(example)), { n: example.n, edges: example.edges })
  }
})

test('every text scene yields narrated beats of two to four sentences', () => {
  for (const id of ['problem', 'requirements', 'intuition', 'alternatives', 'selection']) {
    for (const scene of stage(id).scenes) {
      const beats = getLearningSteps({ scene, run: run(edgeExamples.longBranch) })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) {
        const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
        assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
        assert.ok(beat.title)
      }
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const current = run(edgeExamples.longBranch)
  const peel = getLearningSteps({ scene: { id: 'peel-leaves', title: 'Peel' }, run: current })
  assert.ok(peel.length > 0 && peel.every(beat => beat.step.phase === 'peel'))
  const cycle = getLearningSteps({ scene: { id: 'mark-cycle', title: 'Cycle' }, run: current })
  assert.ok(cycle.length === 1 && cycle[0].step.phase === 'cycle')
  const done = getLearningSteps({ scene: { id: 'return-distances', title: 'Return' }, run: current })
  assert.ok(done.length === 1 && done[0].step.phase === 'done')
})

test('a graph with no tail shows a text beat for the spreading step', () => {
  const beats = getLearningSteps({ scene: { id: 'spread-distances', title: 'Spread' }, run: run(edgeExamples.ring) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('edge-case examples produce the distances their scenes describe', () => {
  assert.deepEqual(run(edgeExamples.ring).result, [0, 0, 0, 0, 0, 0])
  assert.deepEqual(run(edgeExamples.minimumTriangle).result, [0, 0, 0])
  assert.deepEqual(run(edgeExamples.longBranch).result, [0, 0, 0, 1, 2, 3, 4])
  assert.deepEqual(run(edgeExamples.simultaneousLeaves).result, [0, 0, 0, 0, 1, 1, 1])
  assert.deepEqual(run(edgeExamples.twoTails).result, [0, 0, 0, 1, 2, 1])
  assert.deepEqual(run(edgeExamples.forkedTail).result, [0, 0, 0, 1, 2, 2])
})
