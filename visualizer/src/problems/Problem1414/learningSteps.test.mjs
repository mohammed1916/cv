import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_EXAMPLES, FRAME_PHASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = k => ({ input: k, ...buildTrace(k) })
const sentences = text => text.split(/[.!?](?:\s+|$)/).filter(part => part.trim()).length

const EDGE_IDS = ['edge-smallest-target', 'edge-needs-two', 'edge-needs-three', 'edge-exact-fibonacci', 'edge-just-below-fibonacci', 'edge-upper-limit', 'edge-zero-rejected']
// Answers stated in the scene narration. Checked against the trace below.
const STATED = { 1: 1, 4: 2, 12: 3, 21: 1, 33: 4, 1000000000: 14 }

test('every requirement edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8, `requirements has ${ids.length} scenes`)
  for (const id of EDGE_IDS) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('stage counts meet the brief', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(guide.stages.map(s => s.id).join(','), 'problem,requirements,intuition,alternatives,selection,implementation,walkthrough')
})

test('every non-trace scene yields at least one narrated beat of 2 to 4 sentences', () => {
  const current = run(19)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frame phases', () => {
  const current = run(19)
  for (const [id, phase] of Object.entries(FRAME_PHASES)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'subtract-pick', title: 'Subtract' }, run: current }).length, current.result)
  assert.equal(getLearningSteps({ scene: { id: 'build-fibonacci', title: 'Build' }, run: current }).length, 1)
})

test('edge examples produce the answers the scenes state', () => {
  for (const [k, answer] of Object.entries(STATED)) {
    assert.equal(buildTrace(Number(k)).result, answer, `k=${k}`)
  }
  for (const [id, k] of Object.entries(EDGE_EXAMPLES)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(`k = ${k}`), id)
    assert.ok(beat.narration.includes(`the answer is ${STATED[k]}`), id)
  }
})

test('the zero edge case is rejected by the parser', () => {
  assert.throws(() => parseInput('0'))
  assert.equal(parseInput('1'), 1)
})

test('authored examples in index.jsx are unique, at most six, and parse', async () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `${inputs.length} examples`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
})
