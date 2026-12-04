import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = buildTrace(parseInput(examples[0].input))

test('stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields a beat with a 2 to 4 sentence narration', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    if (['meal', 'powers', 'record', 'result'].includes(scene.id)) continue
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('edge scenes exist and each has its own input', () => {
  const requirementIds = new Set(stage('requirements').scenes.map(s => s.id))
  const edgeIds = Object.keys(edgeExamples)
  assert.ok(edgeIds.length >= 1)
  for (const id of edgeIds) assert.ok(requirementIds.has(id), `${id} is a requirement scene`)
  assert.equal(new Set(Object.values(edgeExamples)).size, edgeIds.length, 'edge inputs are distinct')
  const exampleInputs = new Set(examples.map(e => e.input))
  for (const input of Object.values(edgeExamples)) assert.ok(!exampleInputs.has(input), `${input} duplicates a preset`)
})

test('edge beats come from the edge input, not the walkthrough run', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run })
    const own = buildTrace(parseInput(input))
    assert.ok(beat.narration.includes(`answer for this input is ${own.result}`) || beat.narration.includes(String(own.result)), id)
  }
})

test('implementation beats filter the matching frames', () => {
  const cases = { meal: 'meal', powers: 'powers', record: 'record', result: 'done' }
  for (const [sceneId, phase] of Object.entries(cases)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run })
    const expected = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, sceneId)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k], sceneId))
  }
})

test('getLearningSteps returns no implementation beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'powers', title: 'Check' }, run: null }), [])
})
