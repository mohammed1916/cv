import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, expectedResults, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })

test('the requirements stage has a rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('sign-rule'))
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of edges) assert.ok(getLearningSteps({ scene: { id, title: id }, run: null })[0].narration.includes('answer'), id)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([3, -1, 2, -4])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('authored edge examples produce the expected answers', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [key, nums] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace({ nums }).result, expectedResults[key], key)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([-4, -6, -8, 1, 2, 3])
  for (const id of ['start', 'positive', 'negative', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === id), id)
  }
  const negatives = getLearningSteps({ scene: { id: 'negative', title: 'n' }, run: current })
  assert.equal(negatives.length, 3)
})

test('an implementation scene without matching frames falls back to text', () => {
  const beats = getLearningSteps({ scene: { id: 'positive', title: 'p' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
