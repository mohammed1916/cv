import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeCases, edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: nums, ...buildTrace(nums) })

// Independent oracle: scan every index's left and right values directly.
function oracle(nums) {
  let total = 0
  for (let i = 1; i < nums.length - 1; i++) {
    const left = nums.slice(0, i), right = nums.slice(i + 1)
    if (left.every(v => v < nums[i]) && right.every(v => v > nums[i])) total += 2
    else if (nums[i - 1] < nums[i] && nums[i] < nums[i + 1]) total += 1
  }
  return total
}

test('every edge case has its own requirement scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  for (const edge of edgeCases) assert.ok(requirements.includes(edge.id), edge.id)
})

test('every requirement edge scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run([4, 6, 9, 12, 15]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the frames of the matching phase', () => {
  const current = run(parseInput('[4,6,9,12,15,3]'))
  for (const phase of ['start', 'beauty', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
  }
})

test('every guided scene other than the walkthrough yields a beat', () => {
  const current = run([4, 6, 9, 12, 15])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    assert.ok(getLearningSteps({ scene, run: current }).length >= 1, scene.id)
  }
})

test('edge examples produce the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const edge of edgeCases) {
    assert.equal(buildTrace(edge.input).result, edge.answer, edge.id)
    assert.equal(oracle(edge.input), edge.answer, edge.id)
    const beat = getLearningSteps({ scene: { id: edge.id, title: edge.id }, run: run(edge.input) })[0]
    assert.ok(beat.narration.includes(`gives ${edge.answer}`), edge.id)
  }
})
