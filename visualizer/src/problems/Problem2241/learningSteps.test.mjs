import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, aboveStockExample, PHASE_SCENES, getLearningSteps, runExample } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = guide.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const run = ops => ({ input: { ops }, ...buildTrace({ ops }) })
const stage = id => stages.find(s => s.id === id)

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-greedy-miss', 'edge-empty-atm', 'edge-failed-keeps', 'edge-single-note', 'edge-amount-above-stock', 'edge-zero-deposit', 'edge-repeated-deposits', 'edge-exact-total']) {
    assert.ok(ids.includes(id), id)
  }
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
  assert.equal(ids.filter(id => id.startsWith('rule-')).length, 1)
})

test('stage counts match the required shape', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('implementation').scenes.length, Object.keys(PHASE_SCENES).length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields at least one narrated beat for the current run', () => {
  const current = run(edgeExamples.repeatedDeposits.ops)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([...edgeExamples.failedKeeps.ops])
  for (const [id, phase] of Object.entries(PHASE_SCENES)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step === undefined || beat.step.phase === phase), id)
  }
  const reject = getLearningSteps({ scene: { id: 'reject-attempt', title: 'Refuse' }, run: current })
  assert.ok(reject.some(beat => beat.step?.phase === 'reject'))
})

test('reject scene falls back when the input has no refused withdrawal', () => {
  const paid = run([{ op: 'deposit', counts: [1, 0, 0, 0, 0] }, { op: 'withdraw', amount: 20 }])
  const beats = getLearningSteps({ scene: { id: 'reject-attempt', title: 'Refuse' }, run: paid })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge examples are authored, and produce the answers the scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.deepEqual(runExample(edgeExamples.greedyMiss.ops).result, [null, [-1]])
  assert.deepEqual(runExample(edgeExamples.emptyAtm.ops).result, [null, [-1]])
  assert.deepEqual(runExample(edgeExamples.failedKeeps.ops).result, [null, [-1], [1, 0, 0, 0, 0]])
  assert.deepEqual(runExample(edgeExamples.singleNote.ops).result, [null, [0, 0, 0, 0, 1]])
  assert.deepEqual(runExample(edgeExamples.repeatedDeposits.ops).result, [null, null, [1, 1, 0, 0, 0]])
  assert.deepEqual(runExample(edgeExamples.exactTotal.ops).result, [null, [2, 0, 1, 0, 0]])
  assert.deepEqual(runExample(aboveStockExample.ops).result, [null, [-1]])
})

test('the greedy miss has a payable mix that the largest-first pass refuses', () => {
  // Three $20 notes pay 60, yet the largest-first pass refuses it.
  const stock = edgeExamples.greedyMiss.ops[0].counts
  assert.equal(stock[0] * 20 >= 60, true)
  assert.deepEqual(runExample(edgeExamples.greedyMiss.ops).result[1], [-1])
})
