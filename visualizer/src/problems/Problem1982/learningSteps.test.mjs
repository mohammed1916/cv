import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, recoverExample } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = example => ({ input: example, ...buildTrace(parseInput(JSON.stringify(example))) })
const subsetSums = nums => nums.reduce((acc, v) => [...acc, ...acc.map(s => s + v)], [0]).sort((a, b) => a - b)

test('every requirement edge case is its own scene and yields a beat', () => {
  const edges = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.deepEqual(edges.map(scene => scene.id), ['edge-zero-elements', 'edge-negative-elements', 'edge-repeated-elements'])
  assert.ok(stage('requirements').scenes.length >= 8)
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.repeated) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields narrated beats', () => {
  const current = run(edgeExamples.negative)
  for (const s of guide.stages) {
    if (s.source === 'algorithm-trace') continue
    for (const scene of s.scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
    }
  }
})

test('implementation beats come from the trace frames with the same phase', () => {
  const current = run(edgeExamples.negative)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.equal(beat.step.phase, scene.id)
      assert.ok(current.frames.includes(beat.step))
    }
  }
  assert.equal(getLearningSteps({ scene: { id: 'start', title: 'Sort' }, run: null }).length, 0)
})

test('authored edge examples produce the answers the scenes describe', () => {
  const zeros = recoverExample(edgeExamples.zeros)
  assert.deepEqual(zeros, [0, 0, 0])
  assert.deepEqual(recoverExample(edgeExamples.negative), [-2, 3])
  assert.deepEqual(recoverExample(edgeExamples.repeated), [2, 2])
  for (const example of Object.values(edgeExamples)) {
    const result = recoverExample(example)
    assert.equal(result.length, example.n)
    assert.deepEqual(subsetSums(result), [...example.sums].sort((a, b) => a - b))
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
