import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, EDGE_INPUTS } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = stageId => stages.find(stage => stage.id === stageId)
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const run = buildTrace(parseInput(examples[2].input))
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('the guided tutorial has the required stages in order', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.ok(sceneOf('requirements').scenes.length >= 8)
  assert.ok(sceneOf('intuition').scenes.length >= 3)
  assert.ok(sceneOf('alternatives').scenes.length >= 3)
  assert.equal(sceneOf('selection').scenes.length, 1)
  assert.equal(sceneOf('implementation').scenes.length, 4)
})

test('every scene id is unique', () => {
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences: ${beat.narration}`)
    }
  }
})

test('edge scenes exist and match their authored inputs', () => {
  const edgeIds = ['edge-all-eat', 'edge-top-blocks', 'edge-one-match', 'edge-single-mismatch']
  const requirementIds = sceneOf('requirements').scenes.map(scene => scene.id)
  for (const id of edgeIds) {
    assert.ok(requirementIds.includes(id), `${id} missing from requirements`)
    assert.ok(EDGE_INPUTS[id], `${id} has no input`)
  }
  assert.equal(Object.keys(EDGE_INPUTS).length, edgeIds.length)
})

test('edge scenes have a single beat that names the edge result', () => {
  const beats = getLearningSteps({ scene: { id: 'edge-top-blocks', title: 'Edge' }, run })
  assert.equal(beats.length, 1)
  assert.match(beats[0].narration, /4 students wait/)
})

test('implementation beats filter the matching frames', () => {
  const phases = { 'impl-count': 'count', 'impl-serve': 'serve', 'impl-stuck': 'stuck', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const scene = { id, title: id }
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    if (expected.length) {
      assert.equal(beats.length, expected.length, id)
      beats.forEach((beat, k) => assert.equal(beat.step, expected[k], `${id} beat ${k}`))
    } else {
      assert.equal(beats.length, 1)
      assert.equal(beats[0].step, null)
    }
  }
})

test('the stuck implementation beat only uses the stuck frame', () => {
  const beats = getLearningSteps({ scene: { id: 'impl-stuck', title: 'Stop' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step.phase, 'stuck')
})

test('an input that never gets stuck says so for the stuck scene', () => {
  const everyone = buildTrace(parseInput(examples[0].input))
  const beats = getLearningSteps({ scene: { id: 'impl-stuck', title: 'Stop' }, run: everyone })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, null)
  assert.match(beats[0].narration, /never reaches this phase/)
})

test('authored examples are distinct and within the limit', () => {
  assert.ok(examples.length <= 6)
  const inputs = examples.map(example => example.input)
  assert.equal(new Set(inputs).size, inputs.length)
  const edges = Object.values(EDGE_INPUTS)
  for (const input of edges) assert.ok(!inputs.includes(input), `edge input duplicates an example: ${input}`)
})
