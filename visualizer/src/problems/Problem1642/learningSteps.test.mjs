import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, TRACE_SCENE_PHASE } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runOf = text => buildTrace(parseInput(text))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('guided stages are in the required order with the trace walkthrough last', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, Object.keys(TRACE_SCENE_PHASE).length)
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields a beat on some example run', () => {
  const runs = examples.map(example => runOf(example.input))
  for (const scene of allScenes.filter(scene => !scene.source)) {
    const beats = runs.flatMap(run => getLearningSteps({ scene, run }))
    assert.ok(beats.length > 0, `no beat for ${scene.id}`)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 1 && beat.narration.trim().length > 0, scene.id)
  }
})

test('authored narration is two to four sentences', () => {
  const run = runOf(examples[0].input)
  for (const scene of allScenes.filter(scene => !TRACE_SCENE_PHASE[scene.id] && !scene.source)) {
    const [beat] = getLearningSteps({ scene, run })
    if (scene.id.startsWith('edge-') || scene.id.startsWith('req-') || scene.id.startsWith('intuition-') || scene.id.startsWith('alt-') || scene.id.startsWith('problem-') || scene.id === 'chosen-min-heap') {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('edge scenes exist and their example inputs are preset examples without duplicates', () => {
  const requirementIds = scenesOf('requirements').map(scene => scene.id)
  for (const id of Object.keys(EDGE_EXAMPLES)) assert.ok(allScenes.some(scene => scene.id === id), `missing ${id}`)
  for (const id of Object.keys(EDGE_EXAMPLES).filter(id => id.startsWith('edge-'))) assert.ok(requirementIds.includes(id))
  const inputs = Object.values(EDGE_EXAMPLES)
  assert.equal(new Set(inputs).size, inputs.length)
  const presets = examples.map(example => example.input)
  for (const input of inputs) assert.ok(presets.includes(input), input)
  assert.ok(examples.length <= 6)
  assert.equal(new Set(presets).size, presets.length)
})

test('edge scenes exercise their case', () => {
  assert.equal(runOf(EDGE_EXAMPLES['edge-descending']).frames.some(f => f.phase === 'ladder'), false)
  assert.equal(runOf(EDGE_EXAMPLES['edge-no-resource']).result, 0)
  assert.equal(runOf(EDGE_EXAMPLES['edge-ladder-every-climb']).frames.some(f => f.phase === 'stop'), false)
  assert.equal(runOf(EDGE_EXAMPLES['edge-single-building']).result, 0)
  assert.ok(runOf(EDGE_EXAMPLES['req-bricks-run-out']).frames.some(f => f.phase === 'stop'))
})

test('implementation beats filter the matching trace frames', () => {
  for (const example of examples) {
    const run = runOf(example.input)
    for (const [sceneId, phase] of Object.entries(TRACE_SCENE_PHASE)) {
      const scene = { id: sceneId, title: sceneId }
      for (const beat of getLearningSteps({ scene, run })) {
        if (beat.step) assert.equal(beat.step.phase, phase, sceneId)
        else assert.equal(run.frames.some(f => f.phase === phase), false)
      }
    }
  }
  const run = runOf(EDGE_EXAMPLES['req-bricks-run-out'])
  const climbs = getLearningSteps({ scene: { id: 'trace-climb', title: 'c' }, run })
  assert.equal(climbs.length, run.frames.filter(f => f.phase === 'climb').length)
})
