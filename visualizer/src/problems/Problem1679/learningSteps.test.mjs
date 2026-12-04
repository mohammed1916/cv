import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, edgeExamples, IMPLEMENTATION_PHASES, SCENE_TEXT, traceFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

const sample = traceFor('{"nums":[1,1,2,4,5,7],"k":8}')

test('every scene yields a beat for a run that exercises every phase', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length > 0, `scene ${scene.id} has no beat`)
    for (const beat of beats) {
      const count = sentences(beat.narration).length
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('edge scenes exist and each has an example input', () => {
  const edgeScenes = scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 5)
  for (const scene of edgeScenes) {
    assert.ok(edgeExamples.some(example => example.sceneId === scene.id), scene.id)
  }
})

test('edge examples are distinct, within the limit, and valid inputs', () => {
  assert.ok(edgeExamples.length <= 6)
  assert.equal(new Set(edgeExamples.map(example => example.input)).size, edgeExamples.length)
  for (const example of edgeExamples) assert.doesNotThrow(() => traceFor(example.input))
})

test('implementation scenes filter the matching trace frames', () => {
  for (const [sceneId, phase] of Object.entries(IMPLEMENTATION_PHASES)) {
    const scene = scenes.find(item => item.id === sceneId)
    const beats = getLearningSteps({ scene, run: sample })
    const expected = sample.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, sceneId)
    beats.forEach((beat, index) => assert.equal(beat.frame, expected[index]))
  }
})

test('implementation scenes cover one scene per trace phase', () => {
  const phases = new Set(sample.frames.map(frame => frame.phase))
  for (const phase of phases) assert.ok(Object.values(IMPLEMENTATION_PHASES).includes(phase), phase)
})

test('stage counts match the brief', () => {
  const count = id => stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 5)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every authored scene in the guide has narration text', () => {
  for (const scene of scenes) {
    if (IMPLEMENTATION_PHASES[scene.id]) continue
    assert.ok(SCENE_TEXT[scene.id], scene.id)
  }
})
