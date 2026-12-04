import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stageScenes = stage => stage.scenes ?? (stage.source ? [{ id: stage.id, title: stage.title, source: stage.source }] : [])
const scenesOf = id => guide.stages.find(stage => stage.id === id).scenes ?? []
const allScenes = guide.stages.flatMap(stageScenes)
const sample = { input: [3, -4, 2], ...buildTrace([3, -4, 2]) }
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const IMPLEMENTATION = { 'start-total': 'start', 'add-step': 'inspect', 'update-lowest': 'update', 'return-answer': 'done' }

test('every requirement edge case has its own scene', () => {
  const ids = scenesOf('requirements').map(scene => scene.id)
  for (const id of Object.keys(EDGE_CASES)) assert.ok(ids.includes(id), id)
  assert.ok(ids.length >= 8)
})

test('stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 4)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('every scene has an id, a title and at least one beat', () => {
  for (const scene of allScenes) {
    assert.ok(scene.id && scene.title, scene.id)
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('text scenes narrate in two to four sentences', () => {
  for (const scene of allScenes) {
    if (IMPLEMENTATION[scene.id] || scene.source) continue
    for (const beat of getLearningSteps({ scene, run: sample })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  for (const [id, phase] of Object.entries(IMPLEMENTATION)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'add-step', title: 'x' }, run: sample }).length, 3)
})

test('walkthrough yields one beat per trace frame', () => {
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough' }, run: sample })
  assert.equal(beats.length, sample.frames.length)
})

test('requirement edge examples give the answers their scenes state', () => {
  for (const [id, { nums, answer }] of Object.entries(EDGE_CASES)) {
    assert.equal(buildTrace(nums).result, answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id } })
    assert.ok(beat.narration.includes(`the answer is ${answer}.`), id)
  }
})

test('authored examples are unique, at most six, and parse', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.ok(parseInput(text).length >= 1, text)
})
