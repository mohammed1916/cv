import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const run = buildTrace(parseInput(JSON.stringify([4, 7, 2, 9, 6])))
const allScenes = guide.stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ stage: stage.id, scene })))

test('every scene in the non-execution stages yields at least one beat', () => {
  assert.ok(allScenes.length > 0)
  for (const { stage, scene } of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `${stage}/${scene.id} has no beat`)
    for (const beat of beats) {
      assert.ok(beat.narration && beat.narration.trim().length > 0, `${scene.id} has empty narration`)
    }
  }
})

test('stage minimums: requirements 8, intuition 3, alternatives 3, selection 1', () => {
  const count = id => guide.stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
})

test('edge scenes exist, are declared, and each has an authored example', () => {
  const requirementIds = guide.stages.find(s => s.id === 'requirements').scenes.map(s => s.id)
  const edgeIds = requirementIds.filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 5)
  for (const id of Object.keys(EDGE_EXAMPLES)) assert.ok(edgeIds.includes(id), `${id} missing from guide`)
  for (const id of edgeIds) {
    const scene = { id, title: id }
    assert.ok(getLearningSteps({ scene, run }).length >= 1)
  }
})

test('edge example inputs are valid, distinct, and give the expected totals', () => {
  const seen = new Set()
  for (const arr of Object.values(EDGE_EXAMPLES)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(arr)))
    const key = JSON.stringify(arr)
    assert.ok(!seen.has(key), `duplicate edge input ${key}`)
    seen.add(key)
  }
  assert.equal(buildTrace({ arr: EDGE_EXAMPLES['edge-all-even'] }).result, 0)
  assert.equal(buildTrace({ arr: EDGE_EXAMPLES['edge-all-odd'] }).result, 4)
  assert.equal(buildTrace({ arr: EDGE_EXAMPLES['edge-single-value'] }).result, 1)
  assert.equal(buildTrace({ arr: EDGE_EXAMPLES['edge-value-limit'] }).result, 2)
  assert.equal(buildTrace({ arr: EDGE_EXAMPLES['edge-one-odd-among-evens'] }).result, 6)
})

test('implementation beats replay only the frames of their phase', () => {
  const phaseOf = { 'impl-start': 'start', 'impl-parity': 'parity', 'impl-count': 'count', 'impl-record': 'record', 'impl-done': 'done' }
  const impl = guide.stages.find(s => s.id === 'implementation').scenes
  for (const scene of impl) {
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === phaseOf[scene.id])
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
  const parityBeats = getLearningSteps({ scene: { id: 'impl-parity', title: 'x' }, run })
  assert.equal(parityBeats.length, run.input.arr.length)
})
