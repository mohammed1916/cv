import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const implIds = stage('implementation').scenes.map(s => s.id)
const textScenes = scenes.filter(s => !implIds.includes(s.id))
const run = input => buildTrace(input)
const current = run({ colors: 'xxyzzy', neededTime: [2, 5, 1, 4, 3, 3] })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('stage order and counts match the brief', () => {
  assert.deepEqual(guide.stages.map(s => s.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 5)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every edge case has its own requirement scene with an example', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of Object.keys(edgeExamples)) {
    assert.ok(ids.includes(id), id)
    assert.ok(id.startsWith('edge-'))
  }
  assert.equal(Object.keys(edgeExamples).length, 4)
})

test('every scene yields at least one beat with a title and narration', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('text beats use 2 to 4 sentences', () => {
  for (const scene of textScenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats filter the frames of their own phase', () => {
  for (const id of implIds) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(f => f.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'keep', title: 'keep' }, run: null }).length, 0)
})

test('edge example inputs are valid and produce the stated answers', () => {
  const answers = {
    'edge-no-repeats': 0,
    'edge-one-run': 14,
    'edge-one-balloon': 0,
    'edge-equal-costs': 3,
  }
  for (const [id, text] of Object.entries(edgeExamples)) {
    const input = JSON.parse(text)
    assert.equal(buildTrace(input).result, answers[id], id)
  }
})
