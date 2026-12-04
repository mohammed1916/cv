import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, answerFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const runOf = input => ({ input, ...buildTrace(input) })

// Independent check: keep every block of k candies out, recount the flavours that remain, keep the best.
function brute({ candies, k }) {
  let best = 0
  for (let l = 0; l + k <= candies.length; l++) {
    const kept = new Set(candies.filter((_, i) => i < l || i >= l + k))
    best = Math.max(best, kept.size)
  }
  return best
}

test('the requirements stage has the rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'window-counts-rule')
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of ['edge-single-candy', 'edge-share-whole-row', 'edge-one-flavour-survives', 'edge-all-distinct', 'edge-repeat-both-sides', 'edge-smallest-block', 'edge-k-too-large', 'edge-empty-row']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every non-walkthrough scene yields narrated beats for the current run', () => {
  const current = runOf(edgeExamples.smallestBlock)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected answers, matching brute force and the trace', () => {
  const expected = { single: 0, shareWhole: 0, oneFlavour: 1, distinct: 2, repeatBothSides: 2, smallestBlock: 3 }
  for (const [name, answer] of Object.entries(expected)) {
    const example = edgeExamples[name]
    assert.equal(buildTrace(example).result, answer, name)
    assert.equal(answerFor(example), brute(example), name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = runOf(edgeExamples.repeatBothSides)
  const phases = { 'count-flavours': 'start', 'give-first-window': 'window', 'slide-window': 'slide', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    if (frames.length) {
      assert.equal(beats.length, frames.length, id)
      assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
    } else {
      assert.equal(beats.length, 1, id)
      assert.equal(beats[0].step, undefined, id)
    }
  }
})

test('a block covering the whole row has no slide frames, so the slide scene falls back to text', () => {
  const current = runOf(edgeExamples.shareWhole)
  const beats = getLearningSteps({ scene: { id: 'slide-window', title: 'Slide' }, run: current })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
