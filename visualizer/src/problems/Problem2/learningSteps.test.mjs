import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = (l1, l2) => ({ input: { l1, l2 }, ...buildTrace({ l1, l2 }) })

// Independent oracle: add the digit lists as BigInts, least significant digit first.
function oracle(l1, l2) {
  const toBig = list => BigInt([...list].reverse().join('') || '0')
  const sum = [...(toBig(l1) + toBig(l2)).toString()].reverse().map(Number)
  const width = Math.max(l1.length, l2.length)
  return Array.from({ length: Math.max(width, sum.length) }, (_, i) => sum[i] ?? 0)
}

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('requirements stage has one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'digit-order-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('intuition and alternatives have at least three scenes each, selection has one', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
})

test('implementation has one scene per trace phase and is trace-filtered', () => {
  const impl = stage('implementation')
  assert.equal(impl.source, 'algorithm-trace-filtered')
  assert.equal(impl.scenes.length, 8)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('authored edge examples are six inputs with the expected sums', () => {
  const entries = Object.values(edgeExamples)
  assert.equal(entries.length, 6)
  for (const { l1, l2 } of entries) {
    assert.deepEqual(buildTrace({ l1, l2 }).result, oracle(l1, l2), JSON.stringify([l1, l2]))
  }
  assert.deepEqual(buildTrace(edgeExamples.unequal).result, [9, 9, 2])
  assert.deepEqual(buildTrace(edgeExamples.carryChain).result, [0, 0, 0, 1])
})

test('every non-trace scene yields 2 to 4 sentences of narration', () => {
  const current = run(edgeExamples.unequal.l1, edgeExamples.unequal.l2)
  for (const scene of scenes) {
    const implementation = stage('implementation').scenes.includes(scene)
    if (implementation) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw each beat from its own trace phase', () => {
  const current = run([9, 9], [1])
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.step, scene.id)
  }
  const carries = getLearningSteps({ scene: { id: 'carry-digit', title: 'Carry' }, run: current })
  assert.ok(carries.every(beat => beat.step.phase === 'carry'))
  assert.equal(carries.length, 3)
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.equal(done.at(-1).step.phase, 'done')
})

test('implementation beats are empty without a run and carry the trace message', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'setup', title: 'Start' }, run: null }), [])
  const beats = getLearningSteps({ scene: { id: 'sum-column', title: 'Sum' }, run: run([8], [1]) })
  assert.equal(beats.length, 1)
  assert.ok(beats[0].narration.includes(beats[0].step.message))
})
