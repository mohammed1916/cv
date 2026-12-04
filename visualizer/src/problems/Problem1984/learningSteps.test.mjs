import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = input => ({ input, ...buildTrace(input) })
const current = run({ nums: [9, 4, 1, 7], k: 2 })

const EDGE_IDS = ['edge-single-score', 'edge-all-chosen', 'edge-repeated-scores', 'edge-unsorted-input',
  'edge-zero-score', 'edge-best-not-first', 'edge-invalid-k']

test('every requirement edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of EDGE_IDS) assert.ok(ids.includes(id), id)
  assert.ok(ids.length >= 8)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(b => b.title && b.narration), scene.id)
  }
})

test('narration is two to four sentences per beat', () => {
  for (const s of guide.stages.flatMap(x => x.scenes ?? [])) {
    if (s.source) continue
    for (const beat of getLearningSteps({ scene: s, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${s.id}: ${sentences}`)
    }
  }
})

test('implementation scenes take beats from the matching trace phase', () => {
  for (const phase of ['start', 'window', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const expected = current.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('edge examples produce the answers the scenes describe', () => {
  const answer = ex => buildTrace(ex).result
  assert.equal(answer(edgeExamples.single), 0)
  assert.equal(answer(edgeExamples.allChosen), 6)
  assert.equal(answer(edgeExamples.repeated), 0)
  assert.equal(answer(edgeExamples.unsorted), 4)
  assert.equal(answer(edgeExamples.zeroScore), 40)
  assert.equal(answer(edgeExamples.middleBest), 1)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('invalid k is rejected by the parser', () => {
  assert.throws(() => parseInput('{"nums":[4,9],"k":3}'))
})
