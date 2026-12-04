import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ arr: [3, -1, 4, 1, -5, 9] })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('stage counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 5)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique across the guide', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.narration && beat.title, scene.id)
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('edge examples are authored, distinct, and at most six', () => {
  const inputs = Object.values(edgeExamples).map(e => JSON.stringify(e))
  assert.ok(inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
})

test('edge narrations state the answer of their own example', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    const expected = buildTrace(input).result
    assert.ok(beat.narration.endsWith(`the answer is ${expected}.`), id)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const expected = { 'impl-setup': 'setup', 'impl-scan': 'scan', 'impl-count': 'count', 'impl-add': 'add', 'impl-result': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    assert.ok(beats.every((beat, k) => beat.step === frames[k]), id)
  }
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-scan', title: 'x' }, run: null }), [])
})

test('the walkthrough frames end with the solver result', () => {
  const last = getLearningSteps({ scene: { id: 'impl-result', title: 'x' }, run: current }).at(-1)
  assert.ok(last.narration.endsWith(`Return ${current.result}.`))
})
