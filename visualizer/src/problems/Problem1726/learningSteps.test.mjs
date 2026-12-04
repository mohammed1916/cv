import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput, examples, phases } from './algorithm.js'
import { getLearningSteps, edgeExamples, edgeSceneIds } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id)?.scenes ?? []
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runs = [...examples.map(e => e.input), ...Object.values(edgeExamples)].map(text => buildTrace(parseInput(text)))

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('storyGuide keeps legacy keys and has the required stage order', () => {
  assert.equal(guide.number, '1726')
  assert.ok(Array.isArray(guide.edgeCases))
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.deepEqual(scenesOf('implementation').map(s => s.id), phases.map(p => p.id))
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const run of runs) {
    for (const scene of allScenes) {
      if (scene.id === 'walkthrough') continue
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields a beat`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences: ${beat.narration}`)
      }
    }
  }
})

test('edge scenes exist in the requirements stage and cover the edge examples', () => {
  const requirementIds = scenesOf('requirements').map(s => s.id)
  for (const id of edgeSceneIds) assert.ok(requirementIds.includes(id), id)
  assert.equal(edgeSceneIds.length, Object.keys(edgeExamples).length)
  const inputs = Object.values(edgeExamples)
  assert.equal(new Set(inputs).size, inputs.length, 'edge inputs are distinct')
  for (const id of edgeSceneIds) {
    const run = buildTrace(parseInput(edgeExamplesFor(id)))
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, 1)
  }
})

test('edge example answers match the walkthrough', () => {
  assert.equal(buildTrace(parseInput(edgeExamples.singleValue)).result, 0)
  assert.equal(buildTrace(parseInput(edgeExamples.noMatch)).result, 0)
  assert.equal(buildTrace(parseInput(edgeExamples.oneCollision)).result, 8)
  assert.equal(buildTrace(parseInput(edgeExamples.powersOfTwo)).result, 24)
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace(parseInput('[1,2,4,8,16]'))
  for (const phase of ['pair', 'group', 'done']) {
    const scene = { id: phase, title: phase }
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('a group scene without collisions explains the empty step', () => {
  const run = buildTrace(parseInput('[2,5,9]'))
  const beats = getLearningSteps({ scene: { id: 'group', title: 'Count matching pairs' }, run })
  assert.equal(beats.length, 1)
  assert.ok(beats[0].narration.includes('No product repeats'))
})

// Edge scene ids map to their authored inputs; looked up here so the test reads the same mapping as the story.
function edgeExamplesFor(id) {
  const key = { 'edge-single-value': 'singleValue', 'edge-no-match': 'noMatch', 'edge-one-collision': 'oneCollision', 'edge-powers-of-two': 'powersOfTwo' }[id]
  return edgeExamples[key]
}
