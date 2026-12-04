import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = ({ nums, k }) => ({ input: { nums, k }, ...buildTrace({ nums, k }) })
const edgeScenes = guide.stages.find(stage => stage.id === 'requirements').scenes

test('every requirement edge case has its own scene and yields a beat', () => {
  assert.ok(edgeScenes.length >= 8)
  for (const scene of edgeScenes) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.noResize) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run(edgeExamples.oneResize)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const current = run({ nums: [4, 9, 6], k: 1 })
  for (const id of ['fill', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === id), id)
  }
  const fill = getLearningSteps({ scene: { id: 'fill', title: 'Fill' }, run: current })
  assert.equal(fill.length, current.frames.filter(frame => frame.phase === 'fill').length)
})

test('edge examples produce the answers their scenes describe', () => {
  const expected = { single: 0, noResize: 8, oneResize: 3, everyPair: 0, constant: 0, increasing: 12 }
  for (const [key, answer] of Object.entries(expected)) {
    const { nums, k } = edgeExamples[key]
    assert.equal(buildTrace({ nums, k }).result, answer, key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const sceneText = scene => getLearningSteps({ scene, run: null })[0].narration
  assert.ok(sceneText({ id: 'edge-no-resize', title: 'x' }).includes('gives a minimum waste of 8'))
  assert.ok(sceneText({ id: 'edge-one-resize', title: 'x' }).includes('gives a minimum waste of 3'))
  assert.ok(sceneText({ id: 'edge-increasing', title: 'x' }).includes('gives a minimum waste of 12'))
})
