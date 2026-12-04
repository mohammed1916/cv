import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ nums: ['12', '3', '45', '5'], target: '1245' })

test('every requirement scene, including one per edge case, yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 8, 'at least 8 edge-case scenes')
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene in the guide yields a beat', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('edge examples produce the expected answers', () => {
  for (const [name, example] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace({ nums: example.nums, target: example.target }).result, example.expected, name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phases = { 'pairs-start': 'start', 'concatenate-check': 'check', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, index) => assert.equal(beat.step, expected[index], id))
  }
})

test('implementation scenes fall back to a text beat when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'concatenate-check', title: 'Check' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
