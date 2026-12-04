import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = beans => buildTrace({ beans })

test('the requirements stage has a rule scene and eight edge-case scenes', () => {
  const scenes = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(scenes.length, 9)
  assert.equal(scenes[0], 'bag-rule')
  assert.equal(scenes.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const current = run([3, 3, 5, 8])
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene in every stage yields a narrated beat, except the algorithm-trace walkthrough', () => {
  const current = run([1, 5, 5])
  for (const item of guide.stages) {
    for (const scene of item.scenes ?? []) {
      if (item.source === 'algorithm-trace') continue
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.narration), scene.id)
    }
  }
})

test('edge examples are authored, limited to six, and give the expected answers', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(run(edgeExamples.single).result, 0)
  assert.equal(run(edgeExamples.equal).result, 0)
  assert.equal(run(edgeExamples.oneSmall).result, 1)
  assert.equal(run(edgeExamples.huge).result, 3)
  assert.equal(run(edgeExamples.pair).result, 4)
  assert.equal(run(edgeExamples.distinct).result, 4)
})

test('edge-case scene narrations state the answer of their example', () => {
  const beat = getLearningSteps({ scene: { id: 'edge-huge-bag', title: 'Huge' }, run: run([1]) })[0]
  assert.match(beat.narration, /the answer is 3/)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([4, 1, 6, 5])
  const sort = getLearningSteps({ scene: { id: 'sort-beans', title: 'Sort' }, run: current })
  assert.equal(sort.length, 1)
  assert.ok(sort.every(beat => beat.step.phase === 'start'))
  const tries = getLearningSteps({ scene: { id: 'try-target', title: 'Try' }, run: current })
  assert.equal(tries.length, 4)
  assert.ok(tries.every(beat => beat.step.phase === 'try'))
  const done = getLearningSteps({ scene: { id: 'return-best', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scenes fall back to text when there is no run', () => {
  const beats = getLearningSteps({ scene: { id: 'try-target', title: 'Try' }, run: undefined })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})

test('parseInput rejects the empty array shown by the empty-input scene', () => {
  assert.throws(() => parseInput('[]'))
})
