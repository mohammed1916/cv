import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_EXAMPLES, EDGE_SCENE_IDS, getLearningSteps, windowFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes ?? []
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runFor = text => buildTrace(parseInput(text))
const TRACE_IDS = ['prepare-output', 'choose-window', 'write-sum', 'return-result']

test('every scene in the guide yields at least one beat with narration', () => {
  const run = runFor(EDGE_EXAMPLES[0].input)
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `scene ${scene.id} has no beats`)
    for (const beat of beats) assert.ok(beat.narration.trim().length > 0, `scene ${scene.id} has empty narration`)
  }
})

test('authored narration is 2 to 4 sentences', () => {
  const run = runFor(EDGE_EXAMPLES[0].input)
  for (const scene of allScenes) {
    if (TRACE_IDS.includes(scene.id)) continue
    for (const beat of getLearningSteps({ scene, run })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
    }
  }
})

test('requirement stage has at least 8 scenes with unique ids', () => {
  const ids = scenesOf('requirements').map(scene => scene.id)
  assert.ok(ids.length >= 8)
  assert.equal(new Set(ids).size, ids.length)
})

test('stage counts match the brief and scene ids are unique', () => {
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 4)
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist in requirements and each has a distinct valid example', () => {
  const requirementIds = new Set(scenesOf('requirements').map(scene => scene.id))
  for (const id of EDGE_SCENE_IDS) assert.ok(requirementIds.has(id), `missing edge scene ${id}`)
  assert.ok(EDGE_EXAMPLES.length <= 6)
  assert.equal(new Set(EDGE_EXAMPLES.map(example => example.input)).size, EDGE_EXAMPLES.length)
  for (const example of EDGE_EXAMPLES) parseInput(example.input)
})

test('implementation beats filter the matching trace phase', () => {
  const run = runFor(EDGE_EXAMPLES[1].input)
  const expected = { 'prepare-output': 'start', 'choose-window': 'inspect', 'write-sum': 'update', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.every(beat => beat.step.phase === phase), `${id} shows the wrong frames`)
    assert.equal(beats.length, run.frames.filter(frame => frame.phase === phase).length)
  }
  assert.equal(getLearningSteps({ scene: { id: 'choose-window', title: 'x' }, run }).length, run.input.code.length)
})

test('window helper matches the trace for each edge example', () => {
  for (const example of EDGE_EXAMPLES) {
    const { code, k } = JSON.parse(example.input)
    for (const frame of buildTrace({ code, k }).frames.filter(f => f.phase === 'inspect')) {
      assert.deepEqual(frame.snapshot.window, windowFor(frame.snapshot.index, code.length, k))
    }
  }
})

test('no run yields no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: allScenes[0], run: null }), [])
})
