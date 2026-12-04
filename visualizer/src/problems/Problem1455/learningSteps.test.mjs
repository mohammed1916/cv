import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { EDGE_CASES, getLearningSteps, edgeRun } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = stage => stage.scenes ?? []
const stageById = id => stages.find(stage => stage.id === id)

const userRuns = [
  buildTrace({ sentence: 'keep the lantern lit tonight', searchWord: 'lan' }),
  buildTrace({ sentence: 'red blue green', searchWord: 'pink' }),
]

function sentenceCount(text) {
  return (text.match(/[.!?](?=\s|$)/g) ?? []).length
}

test('storyGuide keeps the legacy keys and orders the guided stages', () => {
  assert.equal(guide.number, '1455')
  assert.ok(Array.isArray(guide.edgeCases))
  assert.deepEqual(stages.map(stage => stage.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stageById('walkthrough').source, 'algorithm-trace')
})

test('every scene has a short id and a title', () => {
  const ids = new Set()
  for (const stage of stages) {
    for (const scene of sceneOf(stage)) {
      assert.ok(scene.id && scene.title, `${stage.id} scene needs id and title`)
      assert.ok(!ids.has(scene.id), `duplicate scene id ${scene.id}`)
      ids.add(scene.id)
    }
  }
})

test('requirements stage has at least eight edge scenes, each with its own example', () => {
  const scenes = sceneOf(stageById('requirements'))
  assert.ok(scenes.length >= 8)
  for (const scene of scenes) assert.ok(EDGE_CASES[scene.id], `${scene.id} has no edge example`)
  assert.equal(new Set(scenes.map(scene => scene.id)).size, scenes.length)
})

test('stage scene counts meet the brief', () => {
  assert.equal(sceneOf(stageById('intuition')).length >= 3, true)
  assert.equal(sceneOf(stageById('alternatives')).length >= 3, true)
  assert.equal(sceneOf(stageById('selection')).length, 1)
  assert.equal(sceneOf(stageById('implementation')).length, 4)
})

test('every guided scene yields at least one beat for two different runs', () => {
  for (const run of userRuns) {
    for (const stage of stages) {
      if (stage.source === 'algorithm-trace') continue
      for (const scene of sceneOf(stage)) {
        const beats = getLearningSteps({ scene, run })
        assert.ok(beats.length >= 1, `${scene.id} produced no beat`)
        for (const beat of beats) assert.ok(beat.narration.length > 0, `${scene.id} has empty narration`)
      }
    }
  }
})

test('text scenes narrate with two to four sentences', () => {
  for (const stage of stages) {
    if (stage.id === 'implementation' || stage.source === 'algorithm-trace') continue
    for (const scene of sceneOf(stage)) {
      for (const beat of getLearningSteps({ scene, run: userRuns[0] })) {
        const count = sentenceCount(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'impl-start': 'start', 'impl-inspect': 'inspect', 'impl-update': 'update', 'impl-done': 'done' }
  for (const run of userRuns) {
    for (const [id, phase] of Object.entries(expected)) {
      const scene = { id, title: id }
      const beats = getLearningSteps({ scene, run })
      const fromTrace = run.frames.filter(f => f.phase === phase)
      if (fromTrace.length === 0) {
        assert.equal(beats.length, 1)
        assert.equal(beats[0].step, null)
        continue
      }
      assert.equal(beats.length, fromTrace.length, `${id} beat count`)
      beats.forEach((beat, i) => assert.equal(beat.step, fromTrace[i]))
    }
  }
})

test('the update implementation scene is skipped when no word matches', () => {
  const run = buildTrace({ sentence: 'red blue green', searchWord: 'pink' })
  assert.equal(run.frames.some(f => f.phase === 'update'), false)
  const beats = getLearningSteps({ scene: { id: 'impl-update', title: 'x' }, run })
  assert.equal(beats[0].step, null)
})

test('edge scenes state the answer that the solver returns', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    assert.equal(edgeRun(id).result, edge.answer, `${id} answer`)
    assert.equal(buildTrace(edge.input).result, edge.answer, `${id} trace answer`)
    const narration = getLearningSteps({ scene: { id, title: edge.title }, run: null })[0].narration
    assert.ok(narration.includes(`The answer is ${edge.answer}.`), `${id} narration states the answer`)
  }
})

test('edge example inputs pass the solver parser', () => {
  for (const edge of Object.values(EDGE_CASES)) {
    assert.deepEqual(parseInput(JSON.stringify(edge.input)), edge.input)
  }
})

test('edge scenes cover distinct inputs', () => {
  const keys = Object.values(EDGE_CASES).map(edge => JSON.stringify(edge.input))
  assert.equal(new Set(keys).size, keys.length)
})
