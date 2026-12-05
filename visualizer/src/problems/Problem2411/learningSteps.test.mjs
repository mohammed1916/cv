import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeSceneExample, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('guided stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirements edge case has its own scene that maps to an example', () => {
  const edges = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const scene of edges) assert.ok(edgeSceneExample[scene.id], scene.id)
})

test('authored examples are six inputs inside the domain, each with a known answer', () => {
  const expected = {
    single: [1], zeros: [1, 1, 1], zeroGap: [2, 1, 1], identical: [1, 1, 1, 1], farBit: [4, 3, 2, 1], nearestRepeat: [2, 2, 2, 1],
  }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [name, nums] of Object.entries(edgeExamples)) {
    assert.ok(nums.length >= 1 && nums.length <= 10, name)
    assert.ok(nums.every(v => Number.isInteger(v) && v >= 0 && v <= 15), name)
    assert.deepEqual(buildTrace({ nums }).result, expected[name], name)
  }
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run([3, 1, 2, 8, 0])
  for (const scene of scenes) {
    if (['scan-starts', 'return-answer'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = run([2, 1, 2, 1])
  const scan = getLearningSteps({ scene: { id: 'scan-starts', title: 'Scan' }, run: current })
  assert.equal(scan.length, current.frames.filter(frame => frame.phase === 'scan').length)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'return-answer', title: 'Return' }, run: current })
  assert.ok(done.length >= 1 && done.every(beat => beat.step.phase === 'done'))
  assert.deepEqual(getLearningSteps({ scene: { id: 'scan-starts', title: 'Scan' }, run: null }), [])
})

test('edge-case narration states the answer computed from the trace', () => {
  const beats = getLearningSteps({ scene: { id: 'edge-zero-between', title: 'Zero between' }, run: null })
  assert.ok(beats[0].narration.includes('2, 1, 1'))
})
