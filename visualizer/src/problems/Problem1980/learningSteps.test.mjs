import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, solve, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: nums, ...buildTrace(nums) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const requirementEdgeIds = guide.stages.find(stage => stage.id === 'requirements').scenes
  .map(scene => scene.id).filter(id => id.startsWith('edge-'))

test('the requirements stage has at least eight scenes and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  assert.equal(requirementEdgeIds.length, JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases.length)
  assert.equal(new Set(requirementEdgeIds).size, requirementEdgeIds.length)
})

test('every requirement edge scene yields a beat with a title and narration', () => {
  for (const id of requirementEdgeIds) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(['0']) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].title && beats[0].narration, id)
  }
})

test('every narrated beat has two to four sentences', () => {
  const current = run(['11', '00'])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
  for (const id of ['start', 'flip', 'done']) {
    for (const beat of getLearningSteps({ scene: { id, title: id }, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${id}: ${count} sentences`)
    }
  }
})

test('implementation scenes take their beats from the trace frames with the matching phase', () => {
  const current = run(['1100', '0101', '0010', '1111'])
  for (const id of ['start', 'flip', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === id)
    assert.ok(beats.length > 0, id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k], id))
  }
  const flips = getLearningSteps({ scene: { id: 'flip', title: 'Flip' }, run: current })
  assert.equal(flips.length, 4)
})

test('implementation beats with no matching frames are empty, not invented', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'start', title: 'Start' }, run: null }), [])
})

test('authored examples produce the answers the scenes describe', () => {
  assert.equal(solve(edgeExamples.oneBit), '1')
  assert.equal(solve(edgeExamples.twoRows), '01')
  assert.equal(solve(edgeExamples.sharedPrefix), '1100')
  assert.equal(solve(edgeExamples.allOnes), '000')
  assert.equal(solve(edgeExamples.allZeros), '111')
  assert.equal(solve(edgeExamples.largest), '0'.repeat(16))
})

test('every example answer is absent from its rows and has length n', () => {
  for (const [name, nums] of Object.entries(edgeExamples)) {
    const answer = solve(nums)
    assert.equal(answer.length, nums.length, name)
    assert.ok(!nums.includes(answer), name)
    assert.ok(/^[01]+$/.test(answer), name)
  }
})

test('the two-row example has 10 as its other valid answer', () => {
  const rows = edgeExamples.twoRows
  assert.ok(!rows.includes('10'))
  assert.ok(!rows.includes('01'))
  assert.equal(solve(rows), '01')
})

test('the examples are at most six authored inputs and all are binary and unique', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  for (const nums of inputs) {
    assert.ok(nums.length >= 1 && nums.length <= 16)
    assert.ok(nums.every(s => s.length === nums.length && /^[01]+$/.test(s)))
    assert.equal(new Set(nums).size, nums.length)
  }
})
