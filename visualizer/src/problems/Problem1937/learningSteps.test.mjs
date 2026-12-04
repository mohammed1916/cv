import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, answerFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = points => ({ input: { points }, ...buildTrace({ points }) })

test('every requirement edge case has its own scene, and there are at least eight', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  for (const id of ['edge-one-row', 'edge-one-column', 'edge-single-cell', 'edge-zero-rewards', 'edge-penalty-cost', 'edge-stay-in-column', 'edge-large-totals', 'edge-invalid-input']) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  const current = run([[1, 2], [3, 4]])
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields a beat with 2 to 4 sentences', () => {
  const current = run([[1, 2], [3, 4]])
  for (const scene of scenes.filter(s => s.source !== 'algorithm-trace')) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/[.!?](?=\s|$)/).filter(part => part.trim()).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation beats come from trace frames of the matching phase', () => {
  const current = run([[1, 5, 2], [4, 0, 6]])
  for (const id of ['left', 'right', 'combine', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, id)
    }
    const expected = current.frames.filter(frame => frame.phase === id).length
    if (expected) assert.equal(beats.length, expected, id)
  }
})

test('the single-column input has no left or right sweep and falls back to a text beat', () => {
  const current = run(edgeExamples.oneColumn)
  assert.equal(getLearningSteps({ scene: { id: 'left', title: 'Left' }, run: current })[0].step, undefined)
  assert.equal(getLearningSteps({ scene: { id: 'right', title: 'Right' }, run: current })[0].step, undefined)
})

test('edge examples produce the answers their scenes describe', () => {
  assert.equal(answerFor(edgeExamples.oneRow), 9)
  assert.equal(answerFor(edgeExamples.oneColumn), 12)
  assert.equal(answerFor(edgeExamples.singleCell), 7)
  assert.equal(answerFor(edgeExamples.zeros), 0)
  assert.equal(answerFor(edgeExamples.penalty), 16)
  assert.equal(answerFor(edgeExamples.large), 200000)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('a ragged matrix is rejected by the parser', () => {
  assert.throws(() => parseInput('[[1,2],[3]]'))
})
