import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, phases } from './algorithm.js'
import { edgeExamples, edgeExpected, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stageScenes = id => guide.stages.find(stage => stage.id === id).scenes
const run = stones => ({ input: stones, ...buildTrace(stones) })
const sample = run([3, 3, 3, 5, 5, 8].map(v => v + 1))

test('every requirement scene produces a beat', () => {
  for (const scene of stageScenes('requirements')) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('there is one edge-case scene per edge case, at least eight', () => {
  const edges = stageScenes('requirements').filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edges.length >= 8)
  assert.equal(new Set(edges.map(scene => scene.id)).size, edges.length)
})

test('edge examples produce the expected answers', () => {
  for (const [key, stones] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(stones).result, edgeExpected[key], key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const phaseIds = phases.map(p => p.id)
  for (const scene of stageScenes('implementation')) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.imbalanceThree) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.ok(phaseIds.includes(beat.step.phase), scene.id)
    }
  }
  const odd = getLearningSteps({ scene: { id: 'odd-zeros-rule', title: 'Odd' }, run: run(edgeExamples.imbalanceThree) })
  assert.ok(odd.length >= 1 && odd.every(beat => beat.step?.phase === 'odd'))
  const even = getLearningSteps({ scene: { id: 'even-zeros-rule', title: 'Even' }, run: run(edgeExamples.imbalanceThree) })
  assert.equal(even.length, 1)
  assert.equal(even[0].step, undefined)
})
