import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { getLearningSteps, EDGE_EXAMPLES, DEFAULT_INPUT } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = buildTrace(DEFAULT_INPUT)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every authored scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('stage counts match the brief', () => {
  const stage = id => guide.stages.find(s => s.id === id)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge example has a matching edge scene, and scene ids are unique', () => {
  const ids = new Set(scenes.map(scene => scene.id))
  assert.equal(ids.size, scenes.length)
  for (const edge of EDGE_EXAMPLES) assert.ok(ids.has(edge.sceneId), edge.sceneId)
  assert.ok(scenes.some(scene => scene.id.startsWith('edge-')))
})

test('edge examples are unique, small and give their expected answers', () => {
  assert.ok(EDGE_EXAMPLES.length <= 6)
  const keys = EDGE_EXAMPLES.map(edge => JSON.stringify(edge.input))
  assert.equal(new Set(keys).size, keys.length)
  for (const edge of EDGE_EXAMPLES) assert.equal(buildTrace(edge.input).result, edge.expected, edge.sceneId)
})

test('implementation beats filter the frames of their own phase', () => {
  const phaseOf = { 'impl-start': 'start', 'impl-outside': 'outside', 'impl-middle': 'middle', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
  }
})

test('scenes fall back to the default run when none is supplied', () => {
  assert.ok(getLearningSteps({ scene: { id: 'impl-start', title: 'Start' }, run: null }).length >= 1)
})
