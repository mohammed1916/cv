import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = words => ({ input: { words }, ...buildTrace({ words }) })

test('requirements stage has the rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('palindrome-rule'))
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  const current = run(['ab', 'abba', 'c'])
  for (const stage of guide.stages.filter(stage => ['problem', 'requirements', 'intuition', 'alternatives', 'selection'].includes(stage.id))) {
    for (const scene of stage.scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
    }
  }
})

test('edge examples produce the expected answers', () => {
  assert.equal(buildTrace({ words: edgeExamples.single }).result, 'q')
  assert.equal(buildTrace({ words: edgeExamples.evenLength }).result, 'abba')
  assert.equal(buildTrace({ words: edgeExamples.oddCenter }).result, 'abcba')
  assert.equal(buildTrace({ words: edgeExamples.lateMismatch }).result, 'xyx')
  assert.equal(buildTrace({ words: edgeExamples.none }).result, '')
  assert.equal(buildTrace({ words: edgeExamples.repeated }).result, 'aa')
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.lateMismatch)
  for (const id of ['word', 'compare', 'found', 'reject', 'done']) {
    const scene = scenes.find(item => item.id === id)
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === id), id)
    assert.ok(beats.every(beat => beat.narration.includes(beat.step.message)), id)
  }
  const rejects = getLearningSteps({ scene: { id: 'reject', title: 'Reject' }, run: current })
  assert.equal(rejects.length, 1)
  const found = getLearningSteps({ scene: { id: 'found', title: 'Found' }, run: current })
  assert.equal(found.length, 1)
  assert.equal(found[0].step.result, 'xyx')
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'reject', title: 'Reject' }, run: run(['abba']) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
