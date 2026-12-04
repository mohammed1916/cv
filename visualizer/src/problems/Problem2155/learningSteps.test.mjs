import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

// Independent O(n^2) reference: count zeros before and ones from each split directly.
function bruteBest(nums) {
  const scores = []
  for (let i = 0; i <= nums.length; i++) {
    const zeros = nums.slice(0, i).filter(v => v === 0).length
    const ones = nums.slice(i).filter(v => v === 1).length
    scores.push(zeros + ones)
  }
  const best = Math.max(...scores)
  return scores.flatMap((s, i) => (s === best ? [i] : []))
}

test('the requirements stage has one rule scene and eight edge-case scenes', () => {
  const ids = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'split-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const current = run([1, 0, 0, 1])
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([0, 1, 0, 1])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('authored edge examples give the expected best splits', () => {
  assert.deepEqual(buildTrace({ nums: edgeExamples.zerosOnly }).result, [3])
  assert.deepEqual(buildTrace({ nums: edgeExamples.onesOnly }).result, [0])
  assert.deepEqual(buildTrace({ nums: edgeExamples.singleOne }).result, [0])
  assert.deepEqual(buildTrace({ nums: edgeExamples.tieEnds }).result, [0, 2])
  assert.deepEqual(buildTrace({ nums: edgeExamples.tieMiddle }).result, [1, 3])
})

test('every authored edge example matches the brute-force reference', () => {
  for (const nums of Object.values(edgeExamples)) {
    assert.deepEqual(buildTrace({ nums }).result, bruteBest(nums), JSON.stringify(nums))
  }
  assert.ok(edgeExamples.longest.length <= 40)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([0, 1, 0, 1])
  const phases = { 'impl-start': 'start', 'impl-score': 'score', 'impl-move': 'move', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const starts = getLearningSteps({ scene: { id: 'impl-start', title: 'Start' }, run: current })
  assert.equal(starts.length, 1)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'impl-move', title: 'Move' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
