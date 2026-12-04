import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_SCENES, getLearningSteps, IMPLEMENTATION_PHASE, edgeRun } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stageScenes = id => guide.stages.find(stage => stage.id === id).scenes
const allScenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const defaultRun = buildTrace(6)

// Sentences end with . ! or ? followed by a space or the end of the text.
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('the guided tutorial has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), [
    'problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough',
  ])
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('stage sizes meet the brief', () => {
  assert.ok(stageScenes('requirements').length >= 8)
  assert.ok(stageScenes('intuition').length >= 3)
  assert.ok(stageScenes('alternatives').length >= 3)
  assert.equal(stageScenes('selection').length, 1)
  assert.equal(stageScenes('implementation').length, 7)
})

test('every requirement edge scene exists in the guide and in the scene table', () => {
  const requirementIds = stageScenes('requirements').map(scene => scene.id)
  const edgeIds = EDGE_SCENES.map(scene => scene.id)
  assert.ok(edgeIds.length >= 8)
  assert.deepEqual(requirementIds, edgeIds)
  for (const id of edgeIds) assert.ok(requirementIds.includes(id), id)
})

test('every scene in the guide yields at least one beat', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: defaultRun })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('text and edge scenes narrate in two to four sentences', () => {
  for (const scene of allScenes) {
    if (IMPLEMENTATION_PHASE[scene.id]) continue
    for (const beat of getLearningSteps({ scene, run: defaultRun })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const edge of EDGE_SCENES) {
    const run = edgeRun(edge.id)
    assert.equal(run.result.length, edge.count, edge.id)
    if (edge.answer) assert.deepEqual(run.result, edge.answer, edge.id)
  }
  assert.equal(buildTrace(100).result.length, EDGE_SCENES.find(scene => scene.id === 'edge-upper-limit').count)
})

test('the input-limit scene matches the parser', () => {
  assert.equal(parseInput('1'), 1)
  assert.equal(parseInput('100'), 100)
  assert.throws(() => parseInput('0'), /1 to 100/)
  assert.throws(() => parseInput('101'), /1 to 100/)
})

test('implementation beats come from the matching trace phase', () => {
  for (const [sceneId, phase] of Object.entries(IMPLEMENTATION_PHASE)) {
    const scene = allScenes.find(item => item.id === sceneId)
    const beats = getLearningSteps({ scene, run: defaultRun })
    const expected = defaultRun.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, sceneId)
    for (const beat of beats) assert.equal(beat.step.phase, phase, sceneId)
  }
})

test('the default run covers every implementation phase', () => {
  for (const phase of Object.values(IMPLEMENTATION_PHASE)) {
    assert.ok(defaultRun.frames.some(frame => frame.phase === phase), phase)
  }
})

test('a run without frames gives no implementation beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-keep', title: 'Keep' }, run: null }), [])
})
