import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, IMPLEMENTATION, SCENE_TEXT } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneIds = stage => (stage.scenes ?? []).map(s => s.id)
const scenesOf = id => stages.find(s => s.id === id)
const allScenes = stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ stage: stage.id, ...scene })))
const sentences = text => (text.match(/[.!?](\s|$)/g) ?? []).length

const run = buildTrace(parseInput('{"nums":[3,5,1]}'))

test('every scene yields at least one beat with narration', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
  }
})

test('narration beats are two to four sentences', () => {
  for (const scene of allScenes) {
    for (const beat of getLearningSteps({ scene, run })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('stage counts match the brief', () => {
  assert.equal(sceneIds(scenesOf('problem')).length >= 1, true)
  assert.ok(sceneIds(scenesOf('requirements')).length >= 8)
  assert.ok(sceneIds(scenesOf('intuition')).length >= 3)
  assert.ok(sceneIds(scenesOf('alternatives')).length >= 3)
  assert.equal(sceneIds(scenesOf('selection')).length, 1)
  assert.equal(scenesOf('walkthrough').source, 'algorithm-trace')
})

test('requirement stage has edge scenes with inputs', () => {
  const edges = sceneIds(scenesOf('requirements')).filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 1)
  for (const id of edges) assert.ok(edgeExamples[id], id)
})

test('edge examples are valid inputs and are not duplicated', () => {
  const seen = new Set()
  for (const [id, input] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(input)), id)
    const key = JSON.stringify(input.nums)
    assert.ok(!seen.has(key), `duplicate ${id}`)
    seen.add(key)
  }
  assert.ok(seen.size <= 6)
})

test('implementation beats filter the matching trace frames', () => {
  const frameCount = phase => run.frames.filter(f => f.phase === phase).length
  for (const [id, { phase }] of Object.entries(IMPLEMENTATION)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, frameCount(phase), id)
    for (const beat of beats) assert.equal(beat.step.phase, phase, id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-count-bits', title: 'x' }, run }).length, run.input.nums.length)
})

test('every non-implementation scene has authored text', () => {
  for (const scene of allScenes) {
    if (IMPLEMENTATION[scene.id] || edgeExamples[scene.id]) continue
    assert.ok(SCENE_TEXT[scene.id], scene.id)
  }
})

test('edge narration states the answer from the trace', () => {
  for (const id of Object.keys(edgeExamples)) {
    const beat = getLearningSteps({ scene: { id, title: id } })[0]
    const { nums } = edgeExamples[id]
    assert.ok(beat.narration.includes(String(buildTrace({ nums }).result)), id)
  }
})
