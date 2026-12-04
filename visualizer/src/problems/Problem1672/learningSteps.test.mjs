import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = accounts => ({ input: accounts, ...buildTrace(accounts) })
const current = run([[4, 4], [10, 1], [3, 3, 3]])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)
const IMPLEMENTATION = stage('implementation').scenes.map(scene => scene.id)

test('stage order and counts match the brief', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every requirement edge case has its own scene, and every edge example is a requirement', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
  for (const id of ids) assert.ok(id in edgeExamples, id)
})

test('every scene yields at least one beat with a title and narration', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('text scenes narrate in 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (IMPLEMENTATION.includes(scene.id)) continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come only from the matching trace phase', () => {
  const expected = { 'start-best': 'start', 'sum-customer': 'sum', 'compare-best': 'compare', 'return-best': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('implementation beat counts follow the frames for a three-customer run', () => {
  const count = id => getLearningSteps({ scene: { id, title: id }, run: current }).length
  assert.equal(count('start-best'), 1)
  assert.equal(count('sum-customer'), 3)
  assert.equal(count('compare-best'), 3)
  assert.equal(count('return-best'), 1)
})

test('edge examples are distinct and produce the answers their scenes state', () => {
  const expected = {
    'edge-tied-totals': 10, 'edge-one-customer': 10, 'edge-one-bank': 9, 'edge-all-zero': 0,
    'edge-big-single-balance': 35, 'edge-winner-last': 27, 'edge-winner-first': 50, 'edge-many-customers': 29,
  }
  const keys = Object.keys(edgeExamples)
  assert.equal(new Set(keys.map(k => JSON.stringify(edgeExamples[k]))).size, keys.length)
  for (const [id, answer] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
    assert.equal(buildTrace(edgeExamples[id]).result, answer, id)
    assert.ok(beats[0].narration.includes(`${answer}`), id)
  }
})

test('the all-zero edge narrates without an undefined customer', () => {
  const beats = getLearningSteps({ scene: { id: 'edge-all-zero', title: 'Zero' }, run: null })
  assert.ok(!/NaN|undefined/.test(beats[0].narration))
  const done = buildTrace(edgeExamples['edge-all-zero']).frames.at(-1).message
  assert.ok(!/NaN/.test(done))
})

test('the page examples and edge inputs do not repeat each other', () => {
  const page = ['[[4,4],[10,1],[3,3,3]]', '[[5],[0,0],[9,2,2]]', '[[5]]', '[[3,3],[2,4]]', '[[0]]', '[[2,2,6],[9,1],[4,4,4,1],[0,30,2]]']
  for (const input of Object.values(edgeExamples)) assert.ok(!page.includes(JSON.stringify(input)), JSON.stringify(input))
  assert.ok(page.length <= 6)
})
