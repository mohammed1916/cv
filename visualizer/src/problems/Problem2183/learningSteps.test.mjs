import test from 'node:test'
import assert from 'node:assert/strict'
import storyguide from './storyGuide.json' with { type: 'json' }
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenarios, getLearningSteps } from './learningSteps.js'

const { stages } = storyguide.guidedTutorial
const sceneOf = id => stages.flatMap(stage => stage.scenes ?? []).find(scene => scene.id === id)
const sample = buildTrace({ nums: [2, 3, 4, 6], k: 6 })

test('every requirement scene yields a narrated beat', () => {
  const requirements = stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) {
      assert.equal(typeof beat.narration, 'string')
      assert.ok(beat.narration.length > 0, `empty narration for ${scene.id}`)
    }
  }
})

test('edge examples are authored, within the caps, and give the expected answers', () => {
  const expected = { single: 0, kOne: 3, prime: 2, noPairs: 0, split: 1, large: 4 }
  assert.equal(Object.keys(edgeExamples).length <= 6, true)
  for (const [name, answer] of Object.entries(expected)) {
    const { nums, k } = edgeExamples[name]
    assert.equal(buildTrace({ nums, k }).result, answer, `example ${name}`)
    assert.ok(nums.length <= 10 && nums.every(v => v >= 1 && v <= 30) && k >= 1 && k <= 30)
  }
})

test('every edge-case scene maps to an example and gives the example answer', () => {
  const edgeScenes = stages.find(stage => stage.id === 'requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  for (const scene of edgeScenes) {
    const example = edgeScenarios[scene.id]
    assert.ok(example, `no example for ${scene.id}`)
    const [beat] = getLearningSteps({ scene, run: null })
    assert.match(beat.narration, new RegExp(`answer is ${buildTrace(example).result}\\.`))
  }
})

test('implementation scenes draw their beats from trace frames', () => {
  const run = buildTrace(edgeExamples.prime)
  const implementation = stages.find(stage => stage.id === 'implementation').scenes
  const phasesSeen = new Set()
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) {
      assert.ok(run.frames.includes(beat.step), `beat for ${scene.id} is not a trace frame`)
      phasesSeen.add(beat.step.phase)
    }
  }
  assert.deepEqual([...phasesSeen].sort(), ['done', 'pair', 'start'])
})

test('implementation scenes fall back to a text beat without a run', () => {
  const beats = getLearningSteps({ scene: sceneOf('trace-pair'), run: null })
  assert.equal(beats.length, 0)
  const fallback = getLearningSteps({ scene: { id: 'trace-pair', title: 'Test one pair' }, run: { frames: [] } })
  assert.equal(fallback.length, 1)
  assert.equal(typeof fallback[0].narration, 'string')
})

test('the walkthrough and text stages all yield beats', () => {
  for (const id of ['intuition', 'alternatives', 'selection', 'problem']) {
    for (const scene of stages.find(stage => stage.id === id).scenes) {
      assert.ok(getLearningSteps({ scene, run: null }).length >= 1, scene.id)
    }
  }
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})
