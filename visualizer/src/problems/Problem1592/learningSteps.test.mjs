import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const EXECUTION = 'algorithm-trace'
const sceneStages = stages.filter(stage => stage.source !== EXECUTION)
const allScenes = sceneStages.flatMap(stage => stage.scenes.map(scene => ({ ...scene, stage: stage.id })))
const sample = buildTrace(parseInput('ab  cd'))
const runFor = scene => {
  const edge = EDGE_EXAMPLES.find(e => e.sceneId === scene.id)
  return buildTrace(parseInput(edge ? edge.input : 'ab  cd   ef'))
}
const sentences = text => text.split(/[.!?]+(?:\s+|$)/).filter(s => s.trim().length > 0).length

test('every scene yields at least one beat with 2 to 4 sentences where it is narrated', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: runFor(scene) })
    assert.ok(beats.length >= 1, `scene ${scene.id} has no beat`)
    if (scene.stage === 'implementation') continue
    for (const beat of beats) {
      assert.equal(typeof beat.narration, 'string')
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `scene ${scene.id} has ${count} sentences`)
    }
  }
})

test('stage minimums and order match the brief', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => stages.find(s => s.id === id).scenes?.length ?? 0
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), sample.frames.map(f => f.phase).filter((p, i, a) => a.indexOf(p) === i).length)
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids must be unique')
})

test('edge scenes exist in the requirements stage and have authored examples', () => {
  const requirementIds = new Set(stages.find(s => s.id === 'requirements').scenes.map(s => s.id))
  assert.ok(EDGE_EXAMPLES.length <= 6)
  const inputs = EDGE_EXAMPLES.map(e => e.input)
  assert.equal(new Set(inputs).size, inputs.length, 'edge inputs must be distinct')
  for (const edge of EDGE_EXAMPLES) {
    assert.ok(requirementIds.has(edge.sceneId), `${edge.sceneId} is not a requirements scene`)
    parseInput(edge.input)
  }
  for (const id of ['single-word', 'no-spaces', 'leading-trailing', 'remainder-last', 'many-gaps']) {
    assert.ok(requirementIds.has(id))
  }
})

test('implementation beats come only from frames of the matching phase', () => {
  const run = buildTrace(parseInput('x  y  z '))
  for (const scene of stages.find(s => s.id === 'implementation').scenes) {
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === scene.id)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('returns no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: allScenes[0], run: null }), [])
})
