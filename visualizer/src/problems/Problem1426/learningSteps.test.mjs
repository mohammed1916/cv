import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const indexSource = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
const stages = guide.guidedTutorial.stages
const sceneOf = stage => stages.find(s => s.id === stage).scenes
const allScenes = stages.flatMap(s => s.scenes ?? [])
const run = input => buildTrace(input)
const sentences = text => text.split(/[.!?]+(?:\s|$)/).filter(part => part.trim()).length

test('the guided tutorial has the seven stages in order', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every scene has a unique id and a title', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(allScenes.every(s => s.id && s.title))
})

test('requirements cover every edge scene with at least eight scenes', () => {
  const ids = sceneOf('requirements').map(s => s.id)
  assert.ok(ids.length >= 8)
  assert.deepEqual(ids, EDGE_SCENES.map(s => s.id))
})

test('intuition, alternatives, selection and problem have the required scene counts', () => {
  assert.ok(sceneOf('intuition').length >= 3)
  assert.ok(sceneOf('alternatives').length >= 3)
  assert.equal(sceneOf('selection').length, 1)
  assert.equal(sceneOf('problem').length, 2)
})

test('every scene yields at least one beat', () => {
  for (const scene of allScenes.filter(s => s.id)) {
    const beats = getLearningSteps({ scene, run: run([1, 2, 3]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(b => b.narration && b.narration.length > 0), scene.id)
  }
})

test('text scenes narrate in two to four sentences', () => {
  const textScenes = allScenes.filter(s => !s.id.startsWith('impl-') && !EDGE_SCENES.some(e => e.id === s.id))
  for (const scene of textScenes) {
    const [beat] = getLearningSteps({ scene, run: run([1, 2, 3]) })
    const count = sentences(beat.narration)
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const input = [1, 2, 3, 0, 5]
  const trace = run(input)
  const expected = { 'impl-start': 'start', 'impl-check': 'check', 'impl-count': 'count', 'impl-skip': 'skip', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: trace })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) if (beat.step) assert.equal(beat.step.phase, phase, id)
    const frames = trace.frames.filter(f => f.phase === phase)
    if (frames.length) assert.equal(beats.length, frames.length, id)
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const edge of EDGE_SCENES) {
    const input = parseInput(JSON.stringify(edge.input))
    assert.equal(buildTrace(input).result, edge.answer, edge.id)
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: run(input) })
    assert.ok(beat.narration.includes(`gives ${edge.answer}.`), edge.id)
  }
})

test('the example list has at most six distinct entries that parse and solve', () => {
  const inputs = [...indexSource.matchAll(/input: '([^']*)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) {
    const values = parseInput(text)
    let expected = 0
    for (const x of values) if (values.includes(x + 1)) expected++
    assert.equal(buildTrace(values).result, expected, text)
  }
})
