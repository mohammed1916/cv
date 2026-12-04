import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, EDGE_INPUTS } from './learningSteps.js'

const guide = JSON.parse(readFileSync(fileURLToPath(new URL('./storyGuide.json', import.meta.url)), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneStages = stages.filter(stage => Array.isArray(stage.scenes))
const allScenes = sceneStages.flatMap(stage => stage.scenes.map(scene => ({ ...scene, stage: stage.id })))
const runOf = text => buildTrace(parseInput(text))

test('storyGuide stages are in the required order with the required counts', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  const count = id => stages.find(s => s.id === id).scenes?.length ?? 0
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(stages.find(s => s.id === 'walkthrough').source, 'algorithm-trace')
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields a beat on routed examples and edge inputs', () => {
  const inputs = [...examples.map(e => e.input), ...EDGE_INPUTS.map(e => e.input)]
  for (const text of inputs) {
    const run = runOf(text)
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} on ${text}`)
      for (const beat of beats) assert.ok(beat.narration && beat.narration.length > 0)
    }
  }
  for (const scene of allScenes) assert.ok(getLearningSteps({ scene, run: null }).length >= 1, scene.id)
})

test('narration is two to four sentences per beat', () => {
  const run = runOf(examples[0].input)
  for (const scene of allScenes) {
    for (const beat of getLearningSteps({ scene, run })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length} sentences`)
    }
  }
})

test('edge scenes exist and each has an edge input', () => {
  const requirements = stages.find(s => s.id === 'requirements').scenes.map(s => s.id)
  const edgeScenes = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edgeScenes.length, EDGE_INPUTS.length)
  for (const edge of EDGE_INPUTS) {
    assert.ok(edgeScenes.includes(edge.sceneId), edge.sceneId)
    const run = runOf(edge.input)
    assert.ok(getLearningSteps({ scene: { id: edge.sceneId, title: edge.label }, run }).length >= 1)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const run = runOf(examples[0].input)
  const expect = { 'impl-join': 'join', 'impl-group': 'group', 'impl-match': 'match', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expect)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k]))
    assert.ok(beats.every(beat => beat.step.phase === phase))
  }
})

test('match beats distinguish matched and mismatch frames', () => {
  const run = runOf(EDGE_INPUTS.find(e => e.sceneId === 'edge-repeated-supply').input)
  const beats = getLearningSteps({ scene: { id: 'impl-match', title: 'Match' }, run })
  assert.ok(beats.some(b => b.step.kind === 'mismatch'))
  assert.ok(beats.some(b => b.step.kind === 'matched'))
})

test('all examples and edge inputs are distinct and at most six', () => {
  const inputs = [...examples.map(e => e.input), ...EDGE_INPUTS.map(e => e.input)]
  assert.ok(inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
})
