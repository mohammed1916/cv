import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, edgeScenes, implementationScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = (seats, students) => ({ input: { seats, students }, ...buildTrace({ seats, students }) })

test('every requirement scene, including each edge case, produces a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.some(scene => scene.id === 'matching-rule'))
  const edgeIds = requirements.filter(scene => scene.id.startsWith('edge-')).map(scene => scene.id)
  assert.ok(edgeIds.length >= 8)
  assert.deepEqual(edgeIds.sort(), Object.keys(edgeScenes).sort())
  const current = run([3, 1, 5], [2, 7, 4])
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene in the guide yields at least one narrated beat', () => {
  const current = run([2, 8, 5], [6, 1, 4])
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge examples produce the expected answers', () => {
  for (const [name, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, edgeAnswers[name], name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 1, 5], [2, 7, 4])
  for (const [sceneId, phase] of Object.entries(implementationScenes)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: current })
    assert.ok(beats.length >= 1, sceneId)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), sceneId)
  }
  const pairs = getLearningSteps({ scene: { id: 'impl-pair', title: 'Pair' }, run: current })
  assert.equal(pairs.length, 3)
})

test('implementation scenes fall back to a text beat when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'impl-pair', title: 'Pair' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
