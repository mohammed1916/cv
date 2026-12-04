import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, IMPLEMENTATION_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(item => item.id === id)
const sceneIds = id => stage(id).scenes.map(scene => scene.id)
const traceScenes = stages.filter(item => item.source !== 'algorithm-trace').flatMap(item => item.scenes.map(scene => ({ stage: item.id, scene })))

const SAMPLE = buildTrace([3, 1, 2, 5, 1])

function sentenceCount(text) {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean).length
}

test('stage order and scene counts match the brief', () => {
  assert.deepEqual(stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, Object.keys(IMPLEMENTATION_PHASES).length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique across the guide', () => {
  const ids = stages.flatMap(item => (item.scenes ?? []).map(scene => scene.id))
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with narration', () => {
  for (const { scene } of traceScenes) {
    const beats = getLearningSteps({ scene, run: SAMPLE })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.equal(typeof beat.narration, 'string', scene.id)
      assert.ok(beat.narration.length > 0, scene.id)
    }
  }
})

test('narration beats are two to four sentences', () => {
  for (const { scene } of traceScenes) {
    for (const beat of getLearningSteps({ scene, run: SAMPLE })) {
      const count = sentenceCount(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('every edge scene exists and yields a beat for its own example', () => {
  const requirementIds = sceneIds('requirements')
  for (const id of Object.keys(EDGE_EXAMPLES)) {
    assert.ok(requirementIds.includes(id), `missing edge scene ${id}`)
    const scene = { id, title: id }
    const run = buildTrace(EDGE_EXAMPLES[id])
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, id)
    assert.match(beats[0].narration, /Edge case/)
  }
})

test('edge example inputs are distinct and within the parser limits', () => {
  const keys = Object.values(EDGE_EXAMPLES).map(value => JSON.stringify(value))
  assert.equal(new Set(keys).size, keys.length)
  for (const value of Object.values(EDGE_EXAMPLES)) {
    assert.ok(value.length >= 1 && value.length <= 12)
    assert.ok(value.every(n => Number.isInteger(n) && n >= 0 && n <= 50))
  }
})

test('implementation beats filter the matching trace frames', () => {
  for (const [id, phase] of Object.entries(IMPLEMENTATION_PHASES)) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run: SAMPLE })
    const expected = SAMPLE.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i], id)
      assert.equal(beat.step.phase, phase, id)
    })
  }
})

test('implementation beats fall back cleanly when a phase is absent', () => {
  const rising = buildTrace([1, 2, 3])
  const beats = getLearningSteps({ scene: { id: 'impl-level', title: 'Level' }, run: rising })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.match(beats[0].narration, /does not occur/)
})

test('no run gives no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-start', title: 'Start' }, run: null }), [])
})
