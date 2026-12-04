import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeSceneInputs, implementationScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const runOf = nums => buildTrace(nums)

// Independent oracle: score every contiguous subarray directly.
function oracle(nums) {
  let best = -Infinity
  for (let i = 0; i < nums.length; i++) {
    let sum = 0
    for (let j = i; j < nums.length; j++) {
      sum += (j - i) % 2 === 0 ? nums[j] : -nums[j]
      best = Math.max(best, sum)
    }
  }
  return best
}

test('requirements stage has the rule scene and one scene per edge case (at least 8)', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.includes('alternating-rule'))
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `found ${edges.length} edge scenes`)
  for (const id of edges) assert.ok(edgeSceneInputs[id], `no example for ${id}`)
})

test('at most six authored edge inputs, none empty', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  for (const input of inputs) assert.ok(input.length >= 1)
})

test('every requirement scene produces a narrated beat', () => {
  const run = runOf([3, -1, 1, 2])
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene in every stage produces a beat', () => {
  const run = runOf([3, -1, 1, 2])
  for (const scene of scenes) {
    if (implementationScenes.includes(scene.id)) continue
    assert.ok(getLearningSteps({ scene, run }).length >= 1, scene.id)
  }
})

test('edge examples produce the expected answers from buildTrace', () => {
  assert.equal(runOf(edgeExamples.single).result, -7)
  assert.equal(runOf(edgeExamples.zeros).result, 0)
  assert.equal(runOf(edgeExamples.negatives).result, 1)
  assert.equal(runOf(edgeExamples.evenWinner).result, 5)
  assert.equal(runOf(edgeExamples.restart).result, 12)
  assert.equal(runOf(edgeExamples.extremes).result, 300000)
})

test('edge examples agree with the independent oracle', () => {
  for (const input of Object.values(edgeExamples)) assert.equal(runOf(input).result, oracle(input), JSON.stringify(input))
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const run = runOf([3, -1, 1, 2])
  for (const id of implementationScenes) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && (beat.step.kind ?? beat.step.phase) === id), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'plus', title: 'Plus' }, run }).length, 4)
  assert.equal(getLearningSteps({ scene: { id: 'minus', title: 'Minus' }, run }).length, 4)
})

test('implementation scenes fall back to a text beat without a run', () => {
  const beats = getLearningSteps({ scene: { id: 'plus', title: 'Plus' }, run: null })
  assert.deepEqual(beats, [])
  const fallback = getLearningSteps({ scene: { id: 'plus', title: 'Plus' }, run: { frames: [] } })
  assert.equal(fallback.length, 1)
  assert.ok(fallback[0].narration.length > 0)
})

test('the oracle agrees with a random sample of arrays', () => {
  let state = 2036
  const rand = m => { state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff; return state % m }
  for (let t = 0; t < 100; t++) {
    const nums = Array.from({ length: 1 + rand(12) }, () => rand(41) - 20)
    assert.equal(runOf(nums).result, oracle(nums), JSON.stringify(nums))
  }
})
