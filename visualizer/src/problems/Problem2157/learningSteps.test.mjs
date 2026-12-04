import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = words => ({ input: { words }, ...buildTrace({ words }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.ok(requirements.includes('edit-rule'))
})

test('every requirement scene yields a narrated beat', () => {
  const current = run(['tea', 'eat', 'abc', 'ab'])
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene yields a beat, except the walkthrough which the workspace supplies', () => {
  const current = run(['tea', 'eat', 'abc', 'ab'])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('edge examples give the expected answers', () => {
  assert.deepEqual(buildTrace({ words: edgeExamples.single }).result, [1, 1])
  assert.deepEqual(buildTrace({ words: edgeExamples.sameLetters }).result, [1, 2])
  assert.deepEqual(buildTrace({ words: edgeExamples.replace }).result, [1, 3])
  assert.deepEqual(buildTrace({ words: edgeExamples.addRemove }).result, [1, 2])
  assert.deepEqual(buildTrace({ words: edgeExamples.separate }).result, [2, 1])
  assert.deepEqual(buildTrace({ words: edgeExamples.shifted }).result, [2, 1])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(['tea', 'eat', 'abc', 'ab'])
  const masks = getLearningSteps({ scene: { id: 'letter-sets', title: 'Letter sets' }, run: current })
  assert.equal(masks.length, 1)
  assert.ok(masks.every(beat => beat.step.phase === 'masks'))
  const links = getLearningSteps({ scene: { id: 'link-neighbours', title: 'Link' }, run: current })
  assert.ok(links.length >= 1)
  assert.ok(links.every(beat => beat.step.phase === 'link'))
  const done = getLearningSteps({ scene: { id: 'count-groups', title: 'Count' }, run: current })
  assert.equal(done.length, 1)
  assert.ok(done.every(beat => beat.step.phase === 'done'))
})

test('an implementation scene with no matching frame falls back to text', () => {
  const beats = getLearningSteps({ scene: { id: 'link-neighbours', title: 'Link' }, run: run(['a']) })
  assert.ok(beats.length >= 1)
  assert.ok(beats.every(beat => beat.narration))
})
