import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, phases } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guided = guide.guidedTutorial
const stageScenes = id => guided.stages.find(stage => stage.id === id).scenes
const solve = input => buildTrace(parseInput(JSON.stringify(input))).result
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(part => part.trim().length > 0)
const sampleRun = buildTrace({ length: 8, left: [1, 3], right: [5, 7] })

test('every requirement edge scene exists in the guide and in the scene data', () => {
  const requirementIds = stageScenes('requirements').map(scene => scene.id)
  assert.ok(requirementIds.length >= 8)
  for (const edge of EDGE_CASES) assert.ok(requirementIds.includes(edge.id), edge.id)
  assert.equal(new Set(requirementIds).size, requirementIds.length)
  assert.deepEqual(EDGE_CASES.map(edge => edge.id), requirementIds)
})

test('stages appear in the required order', () => {
  assert.deepEqual(guided.stages.map(stage => stage.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guided.stages.at(-1).source, 'algorithm-trace')
  assert.ok(stageScenes('intuition').length >= 3)
  assert.ok(stageScenes('alternatives').length >= 3)
  assert.equal(stageScenes('selection').length, 1)
})

test('every guide scene has a short id and title and yields at least one beat', () => {
  for (const stage of guided.stages) {
    for (const scene of stage.scenes ?? []) {
      assert.ok(scene.id && scene.title, JSON.stringify(scene))
      const beats = getLearningSteps({ scene, run: sampleRun })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) assert.ok(beat.narration.trim().length > 0, scene.id)
    }
  }
})

test('text scenes narrate in two to four full sentences', () => {
  const textStages = ['problem', 'requirements', 'intuition', 'alternatives', 'selection']
  for (const id of textStages) {
    for (const scene of stageScenes(id)) {
      for (const beat of getLearningSteps({ scene, run: sampleRun })) {
        const count = sentences(beat.narration).length
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('edge scene inputs give the answers the scenes state', () => {
  for (const edge of EDGE_CASES) {
    assert.equal(solve(edge.input), edge.answer, edge.id)
    assert.ok(edge.narration.includes(`${edge.answer}`), edge.id)
  }
  const ids = EDGE_CASES.map(edge => edge.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('implementation beats come from the matching trace phases', () => {
  const expected = { 'impl-start': 'start', 'impl-left': 'left', 'impl-right': 'right', 'impl-done': 'done' }
  const ids = new Set(phases.map(phase => phase.id))
  for (const [id, phase] of Object.entries(expected)) {
    assert.ok(ids.has(phase))
    const beats = getLearningSteps({ scene: { id, title: id }, run: sampleRun })
    assert.ok(beats.length >= 1)
    const frames = sampleRun.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, Math.max(1, frames.length), id)
    beats.forEach((beat, k) => { if (frames.length) assert.equal(beat.step, frames[k]) })
  }
})

test('implementation scenes with no matching frame still explain the step', () => {
  const noRight = buildTrace({ length: 6, left: [2], right: [] })
  const beats = getLearningSteps({ scene: { id: 'impl-right', title: 'x' }, run: noRight })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, null)
  assert.ok(beats[0].narration.length > 20)
})
