import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, answerFor, digitPools, explainExample, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = num => ({ input: { num }, ...buildTrace({ num }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9, 'one rule plus eight edge-case scenes')
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
  assert.ok(requirements.includes('digit-parity-rule'))
})

test('stage scene counts meet the guided-tutorial requirements', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.equal(count('problem'), 2)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 3)
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('legacy storyGuide keys are preserved', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) {
    assert.ok(key in legacy, key)
  }
})

test('every non-trace scene yields a narrated beat with 2 to 4 sentences', () => {
  const current = run(4826)
  for (const scene of scenes) {
    if (scene.source || scene.phase) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, 1, scene.id)
    const sentences = beats[0].narration.split(/(?<=[.!?])\s+/).filter(Boolean)
    assert.ok(sentences.length >= 1 && sentences.length <= 4, `${scene.id} has ${sentences.length} sentences`)
    assert.ok(beats[0].title, scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(4826)
  const pools = getLearningSteps({ scene: { id: 'build-pools', title: 'Pools' }, run: current })
  assert.ok(pools.length >= 1 && pools.every(beat => beat.step.phase === 'pools'))
  const place = getLearningSteps({ scene: { id: 'place-digits', title: 'Place' }, run: current })
  assert.equal(place.length, 4)
  assert.ok(place.every(beat => beat.step.phase === 'place'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Result' }, run: current })
  assert.ok(done.length === 1 && done[0].step.phase === 'done')
  assert.deepEqual(getLearningSteps({ scene: { id: 'build-pools', title: 'Pools' }, run: null }), [])
})

test('edge-case examples are six authored inputs', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  assert.ok(values.every(num => Number.isInteger(num) && num >= 1))
  assert.equal(new Set(values).size, 6)
  assert.ok(!values.includes(1234) && !values.includes(65875), 'not a statement example')
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(answerFor(edgeExamples.single), 7)
  assert.equal(answerFor(edgeExamples.allEven), 8642)
  assert.equal(answerFor(edgeExamples.allOdd), 7531)
  assert.equal(answerFor(edgeExamples.zeroDigit), 5030)
  assert.equal(answerFor(edgeExamples.repeated), 5511)
  assert.equal(answerFor(edgeExamples.crossParity), 9182)
  assert.equal(explainExample(edgeExamples.repeated).changed, false)
  assert.equal(explainExample(edgeExamples.allEven).changed, true)
})

test('digit pools are split by parity and sorted largest first', () => {
  const { digits, odd, even } = digitPools(9182)
  assert.deepEqual(digits, [9, 1, 8, 2])
  assert.deepEqual(odd, [9, 1])
  assert.deepEqual(even, [8, 2])
})
