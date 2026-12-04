import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = ({ piles, k }) => ({ input: { piles, k }, ...buildTrace({ piles, k }) })
const requirementScenes = guide.stages.find(stage => stage.id === 'requirements').scenes

// Each requirement scene, its authored example and the total that scene's narration must state.
const edgeChecks = [
  ['req-odd-pile', 'oddPile', 4],
  ['req-unit-pile', 'unitPiles', 3],
  ['req-tied-maxima', 'tiedMaxima', 12],
  ['req-single-pile-repeat', 'singlePileRepeat', 1],
  ['req-even-pile', 'evenPile', 10],
  ['req-largest-first', 'largestFirst', 9],
]

test('every requirement edge case has its own scene', () => {
  const ids = requirementScenes.map(scene => scene.id)
  assert.ok(ids.length >= 8)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ['req-odd-pile', 'req-unit-pile', 'req-tied-maxima', 'req-single-pile-repeat', 'req-even-pile', 'req-largest-first', 'req-stops-at-one', 'req-empty-rejected']) {
    assert.ok(ids.includes(id), id)
  }
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const scene of requirementScenes) {
    const beats = getLearningSteps({ scene, run: run({ piles: [3, 3, 3], k: 1 }) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('non-trace scenes yield narrated beats', () => {
  const current = run({ piles: [5, 4, 9], k: 2 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id === 'remove' || scene.id === 'done') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ piles: [5, 4, 9], k: 2 })
  const remove = getLearningSteps({ scene: { id: 'remove', title: 'Remove' }, run: current })
  assert.ok(remove.length >= 1)
  assert.ok(remove.every(beat => beat.step && beat.step.phase === 'remove' && current.frames.includes(beat.step)))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.result, current.result)
})

test('edge examples produce the totals their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [sceneId, key, total] of edgeChecks) {
    assert.equal(buildTrace(edgeExamples[key]).result, total, key)
    const text = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: run(edgeExamples[key]) })
      .map(beat => beat.narration).join(' ')
    assert.ok(text.includes(String(total)), `${sceneId} narration should state ${total}`)
  }
})
