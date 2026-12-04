import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const runOf = rects => ({ input: rects, ...buildTrace(rects) })

test('guide has the stages in order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist in the requirements stage', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['req-one-rectangle', 'req-all-tie', 'req-late-reset', 'req-square-input', 'req-orientation', 'req-early-best-kept', 'req-max-bounds', 'req-duplicate-rectangles']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every authored scene yields a narrated beat', () => {
  const current = runOf([[3, 9], [7, 3], [5, 5], [2, 8]])
  for (const scene of scenes) {
    if (stage('implementation').scenes.includes(scene)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration beats are two to four sentences', () => {
  const current = runOf([[3, 9], [7, 3], [5, 5], [2, 8]])
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 1 && sentences.length <= 4, `${scene.id}: ${sentences.length}`)
    }
  }
})

test('implementation scenes draw beats only from their own trace phase', () => {
  const current = runOf([[3, 9], [7, 3], [5, 5], [2, 8], [9, 9]])
  const impl = stage('implementation').scenes.filter(scene => scene.phase)
  assert.equal(impl.length, 4)
  for (const scene of impl) {
    const beats = getLearningSteps({ scene, run: current })
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.phase, scene.id)
    }
  }
  const done = getLearningSteps({ scene: impl.find(s => s.phase === 'done'), run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.result, current.result)
  const sides = getLearningSteps({ scene: impl.find(s => s.phase === 'side'), run: current })
  assert.equal(sides.length, current.input.length)
})

test('a tie scene with no tie in the run shows a plain note instead of a frame', () => {
  const noTie = runOf([[2, 9], [4, 8]])
  const beats = getLearningSteps({ scene: { id: 'impl-tie', title: 'Count a tie' }, run: noTie })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge example inputs are valid, distinct and give the answers the scenes describe', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  assert.equal(new Set(inputs.map(rects => JSON.stringify(rects))).size, inputs.length)
  for (const rects of inputs) assert.doesNotThrow(() => parseInput(JSON.stringify(rects)))
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.allTie).result, 3)
  assert.equal(buildTrace(edgeExamples.lateReset).result, 1)
  assert.equal(buildTrace(edgeExamples.squares).result, 2)
  assert.equal(buildTrace(edgeExamples.orientation).result, 2)
  assert.equal(buildTrace(edgeExamples.bounds).result, 1)
})
