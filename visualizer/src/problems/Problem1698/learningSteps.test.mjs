import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeCases, edgeRun } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneIds = stage => stage.scenes?.map(scene => scene.id) ?? []
const allScenes = stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ stage: stage.id, ...scene })))
const userRun = buildTrace(parseInput('"banana"'))

test('stage order and minimum scene counts', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => sceneIds(stages.find(stage => stage.id === id)).length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: userRun })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      if (scene.stage !== 'implementation') assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length} sentences`)
    }
  }
})

test('edge scenes exist and map to authored examples', () => {
  const requirementIds = sceneIds(stages.find(stage => stage.id === 'requirements'))
  const edgeIds = requirementIds.filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 5)
  assert.deepEqual(edgeCases.map(edge => edge.sceneId).sort(), edgeIds.sort())
  const inputs = edgeCases.map(edge => edge.input)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const edge of edgeCases) assert.ok(edgeRun(edge.sceneId).result >= 1)
})

test('authored examples are unique and capped at six', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(example => example.input)).size, examples.length)
})

test('implementation beats filter the matching frames', () => {
  const phaseFor = { 'impl-sort': 'sort', 'impl-add': 'add', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseFor)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: userRun })
    const expected = userRun.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-add', title: 'x' }, run: userRun }).length, userRun.input.length)
})

test('edge examples give the expected distinct counts', () => {
  assert.equal(buildTrace(parseInput('"kkkk"')).result, 4)
  assert.equal(buildTrace(parseInput('"xyz"')).result, 6)
  assert.equal(buildTrace(parseInput('"q"')).result, 1)
  assert.equal(buildTrace(parseInput('"noon"')).result, 8)
})
