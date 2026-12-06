import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, edgeExamples, IMPLEMENTATION_FILTERS, SCENE_TEXT, traceFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenes = stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

const sample = traceFor('{"s":"cabdzq"}')

// Independent oracle: remove the leftmost consecutive pair until none is left.
function oracle(s) {
  let t = s
  let removed = true
  while (removed) {
    removed = false
    for (let i = 0; i + 1 < t.length; i++) {
      const d = Math.abs(t.charCodeAt(i) - t.charCodeAt(i + 1))
      if (d === 1 || d === 25) {
        t = t.slice(0, i) + t.slice(i + 2)
        removed = true
        break
      }
    }
  }
  return t
}

test('every scene yields beats with two to four sentences each', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length > 0, `scene ${scene.id} has no beat`)
    for (const beat of beats) {
      const count = sentences(beat.narration).length
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('edge scenes exist and each has a distinct authored example', () => {
  const edgeScenes = scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 5)
  for (const scene of edgeScenes) {
    assert.ok(edgeExamples.some(example => example.sceneId === scene.id), scene.id)
  }
  assert.equal(new Set(edgeExamples.map(example => example.input)).size, edgeExamples.length)
  assert.ok(edgeExamples.length <= 6)
})

test('edge examples are valid and match the leftmost-removal oracle', () => {
  for (const example of edgeExamples) {
    const { s } = JSON.parse(example.input)
    assert.ok(s.length >= 1 && s.length <= 20, example.label)
    assert.equal(traceFor(example.input).result, oracle(s), example.label)
  }
})

test('implementation scenes produce beats for the frames they describe', () => {
  for (const [sceneId, filter] of Object.entries(IMPLEMENTATION_FILTERS)) {
    const scene = scenes.find(item => item.id === sceneId)
    assert.ok(scene, sceneId)
    const beats = getLearningSteps({ scene, run: sample })
    const expected = sample.frames.filter(filter)
    assert.equal(beats.length, expected.length, sceneId)
    beats.forEach((beat, index) => assert.equal(beat.frame, expected[index]))
  }
})

test('every trace phase is shown by some implementation scene', () => {
  const phases = new Set(sample.frames.map(frame => frame.phase))
  for (const phase of phases) {
    const shown = sample.frames.filter(frame => frame.phase === phase)
    const covered = Object.values(IMPLEMENTATION_FILTERS).some(filter => shown.some(filter))
    assert.ok(covered, phase)
  }
})

test('every frame carries the top and letter fields used by the comparison view', () => {
  for (const frame of sample.frames.slice(1, -1)) {
    assert.ok('top' in frame && 'letter' in frame, frame.message)
  }
})

test('stage counts match the guide structure', () => {
  const count = id => stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 5)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every non-implementation scene in the guide has narration text', () => {
  for (const scene of scenes) {
    if (IMPLEMENTATION_FILTERS[scene.id]) continue
    assert.ok(SCENE_TEXT[scene.id], scene.id)
  }
})
