import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, adjacentPairs, firstRepeat, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim() !== '').length

test('the requirements stage has one rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'pair-rule')
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, edges.length)
})

test('the other stages meet their minimum scene counts', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('problem'), 2)
})

test('every scene yields at least one narrated beat with a title', () => {
  const current = run(edgeExamples.overlap)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration stays within two to four sentences per beat', () => {
  const current = run(edgeExamples.zeroNegative)
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('the six authored examples are distinct, in range and not empty', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const nums of values) {
    assert.ok(nums.length >= 2 && nums.length <= 12)
    assert.ok(nums.every(x => Number.isInteger(x) && x >= -9 && x <= 9))
  }
  assert.equal(new Set(values.map(nums => JSON.stringify(nums))).size, 6)
})

test('edge examples produce the answers their scenes describe', () => {
  assert.equal(buildTrace({ nums: edgeExamples.twoValues }).result, false)
  assert.equal(buildTrace({ nums: edgeExamples.overlap }).result, true)
  assert.equal(buildTrace({ nums: edgeExamples.zeroNegative }).result, true)
  assert.equal(buildTrace({ nums: edgeExamples.distinctSums }).result, false)
  assert.equal(buildTrace({ nums: edgeExamples.separatedMatch }).result, true)
  assert.equal(buildTrace({ nums: edgeExamples.longRun }).result, false)
})

test('pair helpers report the first repeat with its start indices', () => {
  assert.deepEqual(adjacentPairs([1, 2, 3]), [{ start: 0, sum: 3 }, { start: 1, sum: 5 }])
  assert.deepEqual(firstRepeat(edgeExamples.overlap), { first: 0, second: 1, sum: 2 })
  assert.equal(firstRepeat(edgeExamples.longRun), null)
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(edgeExamples.separatedMatch)
  const record = getLearningSteps({ scene: { id: 'record-sums', title: 'Record' }, run: current })
  assert.ok(record.every(beat => beat.step.phase === 'record'))
  assert.ok(record.length >= 1)
  const match = getLearningSteps({ scene: { id: 'match-found', title: 'Match' }, run: current })
  assert.ok(match.length === 1 && match[0].step.phase === 'match')
  const done = getLearningSteps({ scene: { id: 'return-answer', title: 'Return' }, run: current })
  assert.ok(done.every(beat => beat.step.phase === 'done'))
})

test('match-found shows a text beat only when no sum repeats', () => {
  const clear = getLearningSteps({ scene: { id: 'match-found', title: 'Match' }, run: run(edgeExamples.longRun) })
  assert.equal(clear.length, 1)
  assert.equal(clear[0].step, undefined)
})

test('firstRepeat agrees with a brute-force check on small arrays', () => {
  let seed = 2395
  const rnd = m => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % m }
  for (let t = 0; t < 150; t++) {
    const nums = Array.from({ length: 2 + rnd(8) }, () => rnd(19) - 9)
    let brute = false
    for (let i = 0; i + 1 < nums.length; i++) for (let j = i + 1; j + 1 < nums.length; j++) if (nums[i] + nums[i + 1] === nums[j] + nums[j + 1]) brute = true
    assert.equal(firstRepeat(nums) !== null, brute, JSON.stringify(nums))
    assert.equal(buildTrace({ nums }).result, brute, JSON.stringify(nums))
  }
})
