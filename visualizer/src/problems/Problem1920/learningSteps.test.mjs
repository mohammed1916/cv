import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, answerOf, getLearningSteps, EDGE_SCENES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => (text.match(/[.!?](?=\s|$)/g) || []).length

test('every requirement edge case is its own scene and yields a beat', () => {
  const requirements = stage('requirements').scenes.map(s => s.id)
  assert.equal(requirements.length, 8)
  for (const id of requirements) {
    assert.ok(EDGE_SCENES[id], `no edge definition for ${id}`)
    const beats = getLearningSteps({ scene: { id, title: id }, run: run([1, 0, 2]) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every scene yields narrated beats of 2 to 4 sentences', () => {
  const current = run([2, 0, 3, 1])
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

test('implementation beats come from the matching trace frames', () => {
  const current = run([2, 0, 3, 1])
  const lookup = getLearningSteps({ scene: { id: 'lookup', title: 'Look up' }, run: current })
  assert.equal(lookup.length, current.input.nums.length)
  assert.ok(lookup.every(beat => beat.step.phase === 'lookup'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Result' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.deepEqual(done[0].step.ans, current.result)
})

test('edge examples produce the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.deepEqual(answerOf(edgeExamples.identity), [0, 1, 2, 3])
  assert.deepEqual(answerOf(edgeExamples.singleton), [0])
  assert.deepEqual(answerOf(edgeExamples.swapPair), [0, 1])
  assert.deepEqual(answerOf(edgeExamples.threeCycle), [2, 0, 1])
  assert.deepEqual(answerOf(edgeExamples.fixedBesideSwap), [0, 1, 2])
  assert.deepEqual(answerOf(edgeExamples.reverse), [0, 1, 2, 3])
  const swap = getLearningSteps({ scene: { id: 'edge-swap-pair', title: 'Swap' }, run: null })[0].narration
  assert.ok(swap.includes('The answer is [0,1].'))
  const cycle = getLearningSteps({ scene: { id: 'edge-three-cycle', title: 'Cycle' }, run: null })[0].narration
  assert.ok(cycle.includes('The answer is [2,0,1].'))
})

test('invalid input from the edge scene is rejected by the parser', () => {
  assert.throws(() => parseInput('[0,0,1]'))
})
