import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, UPPER_BOUND, answerFor, getLearningSteps } from './learningSteps.js'

const storyGuide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guide = storyGuide.guidedTutorial
const scenesIn = id => guide.stages.find(stage => stage.id === id).scenes
const run = n => ({ input: { n }, ...buildTrace({ n }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const EDGE_IDS = [
  'edge-one', 'edge-prime', 'edge-prime-square', 'edge-near-square',
  'edge-composite-square', 'edge-largest-prime-square', 'edge-upper-bound', 'edge-out-of-range',
]

test('every edge case has its own requirement scene', () => {
  const ids = scenesIn('requirements').map(scene => scene.id)
  assert.deepEqual(ids, EDGE_IDS)
  assert.equal(storyGuide.edgeCases.length, EDGE_IDS.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of EDGE_IDS) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(7) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
    const count = sentences(beats[0].narration)
    assert.ok(count >= 2 && count <= 4, `${id} has ${count} sentences`)
  }
})

test('implementation scenes take beats from the matching trace phase', () => {
  const current = run(9)
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Try' }, run: current })
  assert.equal(scan.length, 9)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Compare' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.result, true)
  for (const beat of [...scan, ...done]) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4)
})

test('implementation scenes yield no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'scan', title: 'Try' } }), [])
})

test('scene examples produce the answers the scenes describe', () => {
  assert.equal(answerFor(edgeExamples.one).result, false)
  assert.deepEqual(answerFor(edgeExamples.one).divisors, [1])
  assert.equal(answerFor(edgeExamples.prime).result, false)
  assert.equal(answerFor(edgeExamples.prime).divisors.length, 2)
  assert.equal(answerFor(edgeExamples.primeSquare).result, true)
  assert.deepEqual(answerFor(edgeExamples.primeSquare).divisors, [1, 3, 9])
  assert.equal(answerFor(edgeExamples.nearSquare).result, false)
  assert.equal(answerFor(edgeExamples.nearSquare).divisors.length, 4)
  assert.equal(answerFor(edgeExamples.compositeSquare).result, false)
  assert.equal(answerFor(edgeExamples.compositeSquare).divisors.length, 9)
  assert.equal(answerFor(edgeExamples.largestPrimeSquare).result, true)
  assert.equal(answerFor(UPPER_BOUND).result, false)
})

test('the example set stays within six authored inputs and avoids the statement examples', () => {
  const values = Object.values(edgeExamples)
  assert.ok(values.length <= 6)
  assert.ok(!values.includes(2) && !values.includes(4))
})

test('out-of-range input is rejected before any scene runs', () => {
  assert.throws(() => parseInput('0'))
  assert.throws(() => parseInput('101'))
})
