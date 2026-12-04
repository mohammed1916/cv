import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenesOf = stage => stage.scenes ?? []
const allScenes = guide.stages.flatMap(scenesOf)
const run = buildTrace({ n: 5, edges: [[4, 0], [0, 1], [1, 2]] })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene yields a narrated beat', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
  }
})

test('narration beats are two to four sentences', () => {
  for (const scene of allScenes) {
    for (const beat of getLearningSteps({ scene, run })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 1 && n <= 4, `${scene.id}: ${n} sentences`)
      if (!scene.id.match(/^(start|count|collect|done)$/)) assert.ok(n >= 2, `${scene.id}: ${n} sentences`)
    }
  }
})

test('requirements stage has at least eight scenes and the edge scenes exist', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements')
  assert.ok(scenesOf(requirements).length >= 8)
  const ids = scenesOf(requirements).map(scene => scene.id)
  for (const id of ['edge-isolated', 'edge-single', 'edge-chain', 'edge-shared-target']) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes narrate their own example graphs', () => {
  for (const [id, key] of [['edge-isolated', 'isolated'], ['edge-single', 'single'], ['edge-chain', 'chain'], ['edge-shared-target', 'sharedTarget']]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, 1)
    assert.ok(beats[0].step, id)
    assert.deepEqual(beats[0].step.snapshot.sources, buildTrace(EDGE_EXAMPLES[key]).result, id)
  }
})

test('intuition, alternatives and selection have the required scene counts', () => {
  const byId = Object.fromEntries(guide.stages.map(stage => [stage.id, scenesOf(stage).length]))
  assert.ok(byId.intuition >= 3)
  assert.ok(byId.alternatives >= 3)
  assert.equal(byId.selection, 1)
})

test('implementation beats filter the matching trace frames', () => {
  const frames = run.frames
  const beatsFor = id => getLearningSteps({ scene: { id, title: id }, run })
  assert.ok(beatsFor('start').every(beat => beat.step.phase === 'start'))
  assert.equal(beatsFor('start').length, frames.filter(f => f.phase === 'start').length)
  const counted = beatsFor('count')
  assert.equal(counted.length, run.input.edges.length)
  assert.ok(counted.every(beat => beat.step.phase === 'count'))
  assert.ok(beatsFor('collect').every(beat => beat.step.phase === 'collect'))
  assert.equal(beatsFor('done').length, 1)
})

test('an input with no arrows gives the count scene a plain fallback beat', () => {
  const empty = buildTrace({ n: 2, edges: [] })
  const beats = getLearningSteps({ scene: { id: 'count', title: 'Count' }, run: empty })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('the edge example inputs are the expected sources', () => {
  assert.deepEqual(buildTrace(EDGE_EXAMPLES.isolated).result, [0, 1, 2])
  assert.deepEqual(buildTrace(EDGE_EXAMPLES.single).result, [0])
  assert.deepEqual(buildTrace(EDGE_EXAMPLES.chain).result, [3])
  assert.deepEqual(buildTrace(EDGE_EXAMPLES.sharedTarget).result, [0, 1])
})
