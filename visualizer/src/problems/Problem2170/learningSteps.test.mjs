import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('alternating-rule'))
  for (const id of ['edge-singleton', 'edge-alternating', 'edge-all-equal', 'edge-two-values',
    'edge-tie-breaks', 'edge-shared-mode', 'edge-boundary-values', 'edge-max-length']) assert.ok(ids.includes(id), id)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([3, 1, 3, 2, 4, 3])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples are authored, within the visualizer limits, and at most six', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  for (const nums of inputs) {
    assert.ok(nums.length >= 1 && nums.length <= 12)
    assert.ok(nums.every(v => Number.isInteger(v) && v >= 1 && v <= 9))
  }
})

test('edge examples give the expected answers', () => {
  assert.equal(buildTrace({ nums: edgeExamples.single }).result, 0)
  assert.equal(buildTrace({ nums: edgeExamples.alternating }).result, 0)
  assert.equal(buildTrace({ nums: edgeExamples.allEqual }).result, 2)
  assert.equal(buildTrace({ nums: edgeExamples.twoValues }).result, 1)
  assert.equal(buildTrace({ nums: edgeExamples.tie }).result, 3)
  assert.equal(buildTrace({ nums: edgeExamples.fullLength }).result, 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 1, 3, 2, 4, 3])
  const cases = { 'split-parity': 'start', 'count-classes': 'count', 'pick-modes': 'pick', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(cases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
    assert.equal(beats.length, current.frames.filter(frame => frame.phase === phase).length, id)
  }
})

test('implementation scenes fall back to text when there is no run', () => {
  const beats = getLearningSteps({ scene: { id: 'pick-modes', title: 'Pick' }, run: undefined })
  assert.deepEqual(beats, [])
})
