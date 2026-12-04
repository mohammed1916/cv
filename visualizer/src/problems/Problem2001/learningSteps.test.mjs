import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, pairCount } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = rects => buildTrace(parseInput(JSON.stringify(rects)))

// Independent oracle: compare every pair by cross-multiplication.
function oracle(rects) {
  let count = 0
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
    if (rects[i][0] * rects[j][1] === rects[j][0] * rects[i][1]) count++
  }
  return count
}

test('every requirement edge case has its own scene and yields a beat', () => {
  const scenes = stage('requirements').scenes
  assert.equal(scenes.length, 8)
  for (const scene of scenes) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.sameRatio) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const current = run([[2, 4], [1, 2], [3, 6], [5, 7]])
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.id)
    }
  }
  const pair = getLearningSteps({ scene: { id: 'pair', title: 'Pair' }, run: current })
  assert.equal(pair.length, current.frames.filter(f => f.phase === 'pair').length)
  assert.ok(pair.every(beat => beat.step.phase === 'pair'))
})

test('a phase with no frames yields a text beat, not an empty list', () => {
  const none = getLearningSteps({ scene: { id: 'pair', title: 'Pair' }, run: run([[2, 3], [3, 2]]) })
  assert.equal(none.length, 1)
  assert.equal(none[0].step, undefined)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.identical).result, 3)
  assert.equal(buildTrace(edgeExamples.reciprocal).result, 0)
  assert.equal(buildTrace(edgeExamples.sameRatio).result, 1)
  assert.equal(buildTrace(edgeExamples.squares).result, 3)
  assert.equal(buildTrace(edgeExamples.largeGcd).result, 3)
  for (const rects of Object.values(edgeExamples)) {
    assert.equal(pairCount(rects), oracle(rects), JSON.stringify(rects))
  }
})

test('the requirement scene text states the answers of its examples', () => {
  const text = id => getLearningSteps({ scene: { id, title: id }, run: null })[0].narration
  assert.match(text('edge-single'), /For \[\[5, 7\]\], the answer is 0/)
  assert.match(text('edge-identical'), /Three copies of \[3, 4\] give 3 pairs/)
  assert.match(text('edge-reciprocal'), /the answer is 0/)
  assert.match(text('edge-squares'), /the answer is 3/)
  assert.match(text('edge-large-gcd'), /the answer is 3/)
})
