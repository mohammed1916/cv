import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples, IMPLEMENTATION_PHASE, SCENE_IDS } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const scenes = guide.guidedTutorial.stages.flatMap(stage => stage.scenes ?? [])
const stage = id => guide.guidedTutorial.stages.find(s => s.id === id)
const run = buildTrace(parseInput('{"s":"xaby","t":"axbz"}'))

test('every authored scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length} sentences`)
    }
  }
  assert.deepEqual(SCENE_IDS.slice().sort(), scenes.map(s => s.id).sort())
})

test('requirements, intuition and alternatives meet minimum scene counts', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('edge scenes exist, are unique, and each has an edge example', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 5)
  assert.deepEqual(edgeExamples.map(e => e.scene).sort(), edges.sort())
  const inputs = edgeExamples.map(e => e.input)
  assert.equal(new Set(inputs).size, inputs.length)
})

test('implementation beats are exactly the frames of their phase', () => {
  for (const [sceneId, phase] of Object.entries(IMPLEMENTATION_PHASE)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, sceneId)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'build-done', title: 'd' }, run }).length, 1)
})

test('scenes return no beats for a missing run', () => {
  assert.deepEqual(getLearningSteps({ scene: scenes[0], run: null }), [])
})

test('edge examples parse and stay within the six example budget', () => {
  const all = [...edgeExamples.map(e => e.input), '{"s":"ecbbdcab","t":"bdaeeca"}']
  assert.ok(all.length <= 6)
  for (const input of all) assert.equal(buildTrace(parseInput(input)).frames.at(-1).phase, 'done')
})
