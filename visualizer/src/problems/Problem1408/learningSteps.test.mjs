import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, containedWords, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(s => s.id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = words => ({ input: words, ...buildTrace(words) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const TRACE_SCENES = new Set(['start-answer', 'compare-pairs', 'record-match', 'return-answer'])

test('the guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('requirements stage has at least eight scenes, each edge case with its own scene', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8, `found ${ids.length}`)
  const edges = ids.filter(id => id.startsWith('edge-'))
  for (const id of ['edge-no-match', 'edge-lone-word', 'edge-several-lengths', 'edge-equal-length', 'edge-one-container', 'edge-positions', 'edge-max-length']) {
    assert.ok(edges.includes(id), id)
  }
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('intuition has at least three scenes and alternatives at least three', () => {
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
})

test('every scene has a short id and a title', () => {
  for (const scene of allScenes) {
    assert.ok(/^[a-z-]+$/.test(scene.id), scene.id)
    assert.ok(scene.title, scene.id)
  }
})

test('every text scene yields one narrated beat of two to four sentences', () => {
  const current = run(['ash', 'flash', 'tea'])
  for (const scene of allScenes) {
    if (TRACE_SCENES.has(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run(['ash', 'flash', 'tea'])
  const expected = { 'start-answer': 'start', 'compare-pairs': 'compare', 'record-match': 'found', 'return-answer': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length > 0, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
    assert.ok(beats.every(beat => sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4), id)
  }
  const compareFrames = current.frames.filter(f => f.phase === 'compare').length
  assert.equal(getLearningSteps({ scene: { id: 'compare-pairs', title: 'c' }, run: current }).length, compareFrames)
  assert.equal(getLearningSteps({ scene: { id: 'start-answer', title: 's' }, run: current }).length, 1)
})

test('a run with no match still gives the record scene a narrated beat with no step', () => {
  const none = getLearningSteps({ scene: { id: 'record-match', title: 'Record' }, run: run(edgeExamples.noMatch.words) })
  assert.equal(none.length, 1)
  assert.equal(none[0].step, undefined)
  assert.ok(sentences(none[0].narration) >= 2)
})

test('edge-case examples give the answers the solver and the scenes state', () => {
  for (const [name, example] of Object.entries(edgeExamples)) {
    assert.deepEqual(containedWords(example.words), example.answer, `${name} oracle`)
    assert.deepEqual(buildTrace(example.words).result, example.answer, `${name} solver`)
    assert.doesNotThrow(() => parseInput(JSON.stringify(example.words)), name)
  }
})

test('the lone word and equal-length examples give the empty answer', () => {
  assert.deepEqual(edgeExamples.lone.answer, [])
  assert.deepEqual(edgeExamples.equalLength.answer, [])
  assert.deepEqual(edgeExamples.noMatch.answer, [])
})

test('the one-container example records the shared word once', () => {
  assert.deepEqual(buildTrace(edgeExamples.oneContainer.words).result, ['an'])
})

test('the authored page examples parse and are distinct and within the limit', async () => {
  const src = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...src.matchAll(/input: '(\[[^']*\])'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `found ${inputs.length}`)
  assert.equal(new Set(inputs).size, inputs.length, 'no duplicate examples')
  for (const input of inputs) assert.doesNotThrow(() => parseInput(input), input)
})
