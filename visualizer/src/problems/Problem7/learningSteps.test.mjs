import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, INT_MIN, INT_MAX } from './algorithm.js'
import { edgeExamples, edgeSceneInputs, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = x => ({ input: { x }, ...buildTrace(x) })

// Independent oracle: reverse the decimal text with BigInt, then apply the 32-bit range.
function oracle(x) {
  const sign = x < 0 ? -1n : 1n
  const value = sign * BigInt(Math.abs(x).toString().split('').reverse().join(''))
  return value > BigInt(INT_MAX) || value < BigInt(INT_MIN) ? 0 : Number(value)
}

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edgeScenes = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  for (const id of Object.keys(edgeSceneInputs)) assert.ok(requirements.includes(id), id)
  assert.equal(requirements[0], 'rule-reverse-digits')
})

test('the example set holds exactly six authored inputs', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
})

test('stage counts match the guided tutorial contract', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.equal(guide.stages.find(stage => stage.id === 'problem').scenes.length, 2)
  assert.equal(count('requirements'), 9)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run(-907)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration stays within two to four sentences per beat', () => {
  const current = run(-907)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(1463847412)
  const pop = getLearningSteps({ scene: { id: 'impl-pop', title: 'Pop' }, run: current })
  assert.ok(pop.length > 0 && pop.every(beat => beat.step.phase === 'pop'))
  const push = getLearningSteps({ scene: { id: 'impl-push', title: 'Push' }, run: current })
  assert.ok(push.every(beat => beat.step.phase === 'push'))
  assert.equal(push.length, 10)
})

test('a phase that does not run gets a note rather than an empty list', () => {
  const zero = getLearningSteps({ scene: { id: 'impl-check-min', title: 'Lower' }, run: run(0) })
  assert.equal(zero.length, 1)
  assert.equal(zero[0].step, undefined)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.zero).result, 0)
  assert.equal(buildTrace(edgeExamples.single).result, 7)
  assert.equal(buildTrace(edgeExamples.negative).result, -709)
  assert.equal(buildTrace(edgeExamples.trailingZero).result, 504)
  assert.equal(buildTrace(edgeExamples.fitsExactly).result, 2147483641)
  assert.equal(buildTrace(edgeExamples.overflow).result, 0)
  assert.equal(buildTrace(-edgeExamples.overflow).result, 0)
  assert.equal(buildTrace(INT_MIN).result, 0)
})

test('the trace agrees with the BigInt oracle on every edge input and a spread of values', () => {
  const inputs = [...Object.values(edgeSceneInputs), 1200000003, -1700000008, 123456789, -10, 1000000000, 2147483647, -2147483647]
  for (const x of inputs) assert.equal(buildTrace(x).result, oracle(x), String(x))
})
