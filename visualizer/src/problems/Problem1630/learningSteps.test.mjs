import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const sceneIds = id => (stage(id).scenes ?? []).map(scene => scene.id)

const run = buildTrace(parseInput(examples[0].input))
const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every guided scene yields a beat with 2 to 4 sentences', () => {
  for (const s of stages) {
    for (const scene of s.scenes ?? []) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `scene ${scene.id} has no beat`)
      for (const beat of beats) {
        const n = sentenceCount(beat.narration)
        assert.ok(n >= 2 && n <= 4, `scene ${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('stage scene counts meet the brief', () => {
  assert.ok(sceneIds('requirements').length >= 8)
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  const all = stages.flatMap(s => s.scenes ?? []).map(scene => scene.id)
  assert.equal(new Set(all).size, all.length, 'scene ids are unique')
})

test('edge scenes exist and their fixed inputs solve as narrated', () => {
  const edges = { 'constant-subarray': true, 'two-positions': true, 'inconsistent-gap': false }
  for (const [id, expected] of Object.entries(edges)) {
    assert.ok(sceneIds('requirements').includes(id), `missing edge scene ${id}`)
    assert.ok(EDGE_EXAMPLES[id], `missing edge input ${id}`)
    assert.equal(buildTrace(parseInput(EDGE_EXAMPLES[id].input)).result[0], expected, id)
    assert.ok(getLearningSteps({ scene: { id, title: id }, run }).length >= 1)
  }
})

test('implementation beats filter the matching trace frames', () => {
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k], `${scene.id} beat ${k}`))
  }
})

test('examples are at most six, distinct, and distinct from edge inputs', () => {
  assert.ok(examples.length >= 1 && examples.length <= 6)
  const inputs = [...examples.map(e => e.input), ...Object.values(EDGE_EXAMPLES).map(e => e.input)]
  assert.equal(new Set(inputs).size, inputs.length)
})
