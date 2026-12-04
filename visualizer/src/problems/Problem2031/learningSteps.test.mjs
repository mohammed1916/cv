import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => buildTrace(nums)

// Independent oracle: count every subarray with more ones than zeros.
function oracle(nums) {
  let count = 0
  for (let i = 0; i < nums.length; i++) {
    let balance = 0
    for (let j = i; j < nums.length; j++) {
      balance += nums[j] === 1 ? 1 : -1
      if (balance > 0) count++
    }
  }
  return count
}

test('the requirements stage has the rule scene and at least eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.includes('subarray-rule'))
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `${edges.length} edge scenes`)
})

test('every requirement scene produces a narrated beat', () => {
  const current = run([1, 0, 1, 1])
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run([0, 1, 1])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples produce the answers their scenes describe', () => {
  for (const [name, nums] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(nums).result, oracle(nums), name)
  }
  assert.equal(buildTrace(edgeExamples.single).result, 1)
  assert.equal(buildTrace(edgeExamples.zero).result, 0)
  assert.equal(buildTrace(edgeExamples.allOnes).result, 6)
  assert.equal(buildTrace(edgeExamples.allZeros).result, 0)
  assert.equal(buildTrace(edgeExamples.tie).result, 1)
  assert.equal(buildTrace(edgeExamples.leadingZeros).result, 9)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([0, 1, 1, 0, 1])
  const phases = { 'implement-start': 'start', 'implement-prefix': 'prefix', 'implement-count': 'count', 'implement-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const countBeats = getLearningSteps({ scene: { id: 'implement-count', title: 'Count' }, run: current })
  assert.equal(countBeats.length, current.input.length)
})

test('implementation scenes fall back to a text beat when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'implement-count', title: 'Count' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
