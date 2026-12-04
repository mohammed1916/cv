import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = ops => ({ input: ops, ...buildTrace(ops) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('every requirement edge case has its own scene', () => {
  const requirements = stage('requirements').scenes.map(s => s.id)
  assert.ok(requirements.length >= 8)
  for (const id of ['edge-one-increment', 'edge-one-decrement', 'edge-all-decrements', 'edge-cancel',
    'edge-operator-position', 'edge-max-length', 'edge-empty-rejected', 'edge-malformed-rejected']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every requirement edge scene yields a beat with 2 to 4 sentences', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run(['X++']) })
    assert.equal(beats.length, 1, scene.id)
    const count = sentences(beats[0].narration).length
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
})

test('implementation beats come from frames whose phase matches the scene id', () => {
  const current = run(['X++', '--X', '++X'])
  for (const id of ['start', 'op', 'done']) {
    const scene = stage('implementation').scenes.find(s => s.id === id)
    const beats = getLearningSteps({ scene, run: current })
    const expected = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, id)
      const count = sentences(beat.narration).length
      assert.ok(count >= 2 && count <= 4, `${id} beat has ${count} sentences`)
    })
  }
})

test('edge examples produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace(edgeExamples.singleUp).result, 1)
  assert.equal(buildTrace(edgeExamples.singleDown).result, -1)
  assert.equal(buildTrace(edgeExamples.decrements).result, -3)
  assert.equal(buildTrace(edgeExamples.cancel).result, 0)
  assert.equal(buildTrace(edgeExamples.mixedPosition).result, 1)
  assert.equal(buildTrace(edgeExamples.longRun).result, 20)
  assert.equal(edgeExamples.longRun.length, 100)
})

test('rejected edge cases are rejected by the input check', () => {
  assert.throws(() => parseInput('[]'))
  assert.throws(() => parseInput('["X+"]'))
})

test('one-running-value narration reports the values the trace produces', () => {
  const scene = stage('intuition').scenes.find(s => s.id === 'one-running-value')
  const [beat] = getLearningSteps({ scene, run: run(['X++']) })
  assert.ok(beat.narration.includes('1, 2, 1'))
})
