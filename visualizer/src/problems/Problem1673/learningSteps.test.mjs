import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(s => s.id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = (values, k) => buildTrace({ values, k })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const TRACE_SCENES = new Set(['start-stack', 'scan-values', 'pop-larger', 'push-or-skip', 'return-answer'])
const sample = run([3, 5, 2, 6], 2)

test('the guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirements stage has at least eight unique scenes including the edge cases', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8, `found ${ids.length}`)
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ['edge-keep-all', 'edge-single-choice', 'edge-equal-values', 'edge-room-check']) assert.ok(ids.includes(id), id)
})

test('intuition and alternatives have at least three scenes, selection exactly one', () => {
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
})

test('implementation has one scene per trace phase', () => {
  assert.deepEqual(sceneIds('implementation'), ['start-stack', 'scan-values', 'pop-larger', 'push-or-skip', 'return-answer'])
})

test('every scene id is short and has a title', () => {
  for (const scene of allScenes) {
    assert.ok(/^[a-z-]+$/.test(scene.id), scene.id)
    assert.ok(scene.title, scene.id)
  }
})

test('every text scene yields narrated beats of two to four sentences', () => {
  for (const scene of allScenes) {
    if (TRACE_SCENES.has(scene.id)) continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('every scene, including the walkthrough, yields a beat for a run', () => {
  for (const scene of allScenes) {
    assert.ok(getLearningSteps({ scene, run: sample }).length >= 1, scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const expected = { 'start-stack': 'start', 'scan-values': 'scan', 'pop-larger': 'pop', 'push-or-skip': 'push', 'return-answer': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length > 0, id)
    assert.ok(beats.every(beat => beat.step?.phase === phase || (id === 'pop-larger' && !beat.step)), id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'scan-values', title: 's' }, run: sample }).length, sample.input.values.length)
  assert.equal(getLearningSteps({ scene: { id: 'start-stack', title: 's' }, run: sample }).length, 1)
})

test('a run with no pops gives the pop scene a narrated beat with no step', () => {
  const none = getLearningSteps({ scene: { id: 'pop-larger', title: 'Pop' }, run: run([1, 2, 3], 2) })
  assert.equal(none.length, 1)
  assert.equal(none[0].step, undefined)
  assert.ok(sentences(none[0].narration) >= 2)
})

test('edge-case examples give the answers the solver and the scenes state', () => {
  for (const [name, example] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace({ values: example.values, k: example.k }).result, example.answer, name)
    assert.ok(example.k >= 1 && example.k <= example.values.length, name)
    parseInput(JSON.stringify({ values: example.values, k: example.k }))
  }
})

test('authored example inputs are distinct', () => {
  const keys = Object.values(edgeExamples).map(e => JSON.stringify([e.values, e.k]))
  assert.equal(new Set(keys).size, keys.length)
})
