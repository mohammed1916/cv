import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, implementationScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const runOf = input => ({ input, ...buildTrace(input) })

test('requirements stage has the rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements[0], 'change-rule')
  const edges = requirements.slice(1)
  assert.equal(edges.length, 8)
  for (const id of edges) assert.ok(id in edgeScenes, id)
})

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: runOf(edgeExamples.sorted) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples produce the expected answers', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.lengthEqualsK).result, 0)
  assert.equal(buildTrace(edgeExamples.sorted).result, 0)
  assert.equal(buildTrace(edgeExamples.equal).result, 0)
  assert.equal(buildTrace(edgeExamples.descending).result, 5)
  assert.equal(buildTrace(edgeExamples.twoClasses).result, 2)
  for (const example of Object.values(edgeExamples)) {
    assert.equal(buildTrace(example).result, example.answer)
  }
})

test('each edge scene narrates the answer of its example', () => {
  for (const [sceneId, name] of Object.entries(edgeScenes)) {
    const [beat] = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: runOf(edgeExamples[name]) })
    assert.ok(beat.narration.includes(`${edgeExamples[name].answer} change`), sceneId)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = runOf({ arr: [4, 3, 2, 1], k: 2 })
  for (const [sceneId, phase] of Object.entries(implementationScenes)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: current })
    assert.ok(beats.length >= 1, sceneId)
    assert.ok(beats.every(beat => beat.step && (beat.step.kind ?? beat.step.phase) === phase), sceneId)
  }
  const search = getLearningSteps({ scene: { id: 'implement-search', title: 'Search' }, run: current })
  assert.ok(search.some(beat => beat.step.lo !== null))
})

test('implementation scenes fall back to text when the run has no matching frame', () => {
  const beats = getLearningSteps({ scene: { id: 'implement-search', title: 'Search' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('input and expected-answer scenes narrate for the current run', () => {
  const current = runOf(edgeExamples.descending)
  for (const id of ['input-output', 'expected-answer']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1 && beats[0].narration.length > 0, id)
  }
})
