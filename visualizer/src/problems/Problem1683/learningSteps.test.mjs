import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeInputs } from './learningSteps.js'

const guide = JSON.parse(readFileSync(fileURLToPath(new URL('./storyGuide.json', import.meta.url)), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneStages = stages.filter(stage => stage.source !== 'algorithm-trace')
const allScenes = sceneStages.flatMap(stage => stage.scenes.map(scene => ({ ...scene, stage: stage.id })))
const inputs = [...examples.map(example => example.input), ...Object.values(edgeInputs)]
const runs = inputs.map(text => buildTrace(parseInput(text)))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene in every stage yields at least one beat for every example', () => {
  for (const run of runs) {
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} gave no beat`)
      for (const beat of beats) assert.ok(beat.narration && beat.narration.trim(), `${scene.id} has empty narration`)
    }
  }
})

test('each beat is two to four sentences', () => {
  for (const run of runs) {
    for (const scene of allScenes) {
      for (const beat of getLearningSteps({ scene, run })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences: ${beat.narration}`)
      }
    }
  }
})

test('requirement stage has at least eight scenes and each edge scene exists', () => {
  const requirements = stages.find(stage => stage.id === 'requirements')
  assert.ok(requirements.scenes.length >= 8)
  const ids = new Set(requirements.scenes.map(scene => scene.id))
  for (const id of Object.keys(edgeInputs)) assert.ok(ids.has(id), `missing edge scene ${id}`)
  assert.equal(new Set(requirements.scenes.map(scene => scene.id)).size, requirements.scenes.length)
})

test('stage minimums and order match the brief', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stages.find(stage => stage.id === 'intuition').scenes.length >= 3)
  assert.ok(stages.find(stage => stage.id === 'alternatives').scenes.length >= 3)
  assert.equal(stages.find(stage => stage.id === 'selection').scenes.length, 1)
  assert.equal(stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique across the guide', () => {
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('implementation beats carry only frames of their phase', () => {
  const phases = { 'impl-load': 'load', 'impl-measure': 'measure', 'impl-keep': 'keep', 'impl-skip': 'skip', 'impl-done': 'done' }
  const run = buildTrace(parseInput(examples[0].input))
  for (const [sceneId, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run })
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), `${sceneId} has a frame of another phase`)
    assert.equal(beats.length, run.frames.filter(frame => frame.phase === phase).length || 1)
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-keep', title: 'Keep' }, run }).length, 2)
  assert.equal(getLearningSteps({ scene: { id: 'impl-skip', title: 'Skip' }, run }).length, 3)
})

test('edge scenes use inputs that show their edge', () => {
  const lengths = text => buildTrace(parseInput(text)).input.map(row => row.content.length)
  assert.ok(lengths(edgeInputs['boundary-fifteen']).includes(15))
  assert.ok(lengths(edgeInputs['boundary-sixteen']).includes(16))
  assert.ok(lengths(edgeInputs['empty-content']).includes(0))
  assert.equal(lengths(edgeInputs['single-row']).length, 1)
  assert.equal(buildTrace(parseInput(edgeInputs['none-kept'])).result.length, 0)
  assert.equal(buildTrace(parseInput(edgeInputs['all-kept'])).result.length, 3)
})

test('the example list stays within six unique inputs', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(example => example.input)).size, examples.length)
})
