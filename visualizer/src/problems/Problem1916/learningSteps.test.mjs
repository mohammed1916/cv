import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeCases, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyguide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = prevRoom => ({ input: { prevRoom }, ...buildTrace({ prevRoom }) })

// Authored answers, checked by hand: n! divided by the product of subtree sizes.
const expected = {
  'edge-one-room': 1,
  'edge-two-rooms': 1,
  'edge-chain': 1,
  'edge-star': 24,
  'edge-two-siblings': 2,
  'edge-parent-after-child': 1,
  'edge-two-level-fork': 3,
  'edge-high-index-parent': 2,
}

test('every edge case has its own requirement scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(edgeCases.length, 8)
  for (const edge of edgeCases) assert.ok(requirements.includes(edge.id), edge.id)
})

test('every edge scene yields a narrated beat that states its answer', () => {
  for (const edge of edgeCases) {
    const beats = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: null })
    assert.equal(beats.length, 1, edge.id)
    assert.ok(beats[0].narration.includes(`the answer is ${expected[edge.id]}.`), edge.id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([-1, 0, 0, 1, 1])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([-1, 0, 0, 1, 1])
  for (const phase of ['sizes', 'divide', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.ok(beats.length >= 1, phase)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), phase)
    assert.equal(beats.length, current.frames.filter(frame => frame.phase === phase).length, phase)
  }
  const order = getLearningSteps({ scene: { id: 'order', title: 'Prerequisite map' }, run: current })
  assert.equal(order.length, 1)
  assert.equal(order[0].step, undefined)
})

test('authored examples produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const edge of edgeCases) {
    assert.equal(buildTrace({ prevRoom: edge.input }).result, expected[edge.id], edge.id)
  }
})
