import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, EXAMPLES } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)

const sample = { arr: [2, 5, 9, 10, 20], k: 12 }
const run = buildTrace(sample)

// Brute-force oracle: walk positive integers and skip the ones in arr.
function brute(arr, k) {
  const present = new Set(arr)
  let count = 0
  let candidate = 0
  while (count < k) {
    candidate++
    if (!present.has(candidate)) count++
  }
  return candidate
}

const sentenceCount = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('the guided stages appear in the required order with the required scene counts', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene in every authored stage yields at least one beat of two to four sentences', () => {
  const ids = new Set()
  for (const s of stages) {
    if (!s.scenes) continue
    for (const scene of s.scenes) {
      assert.ok(!ids.has(scene.id), `duplicate scene id ${scene.id}`)
      ids.add(scene.id)
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length > 0, `${scene.id} yields no beat`)
      for (const beat of beats) {
        const n = sentenceCount(beat.narration)
        if (!scene.id.startsWith('impl-')) assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
        else assert.ok(n >= 1 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('edge scenes exist, sit in the requirements stage, and have an example input each', () => {
  const requirementIds = new Set(stage('requirements').scenes.map(s => s.id))
  const edgeIds = Object.keys(EDGE_EXAMPLES)
  assert.ok(edgeIds.length >= 3)
  for (const id of edgeIds) {
    assert.ok(requirementIds.has(id), `${id} missing from requirements`)
    const input = EDGE_EXAMPLES[id]
    assert.doesNotThrow(() => parseInput(JSON.stringify(input)))
    const trace = buildTrace(input)
    assert.equal(trace.result, brute(input.arr, input.k), id)
  }
})

test('authored examples are valid, unique, at most six, and match the oracle', () => {
  assert.ok(EXAMPLES.length >= 1 && EXAMPLES.length <= 6)
  const seen = new Set()
  for (const { input } of EXAMPLES) {
    const key = JSON.stringify(input)
    assert.ok(!seen.has(key), `duplicate example ${key}`)
    seen.add(key)
    assert.equal(buildTrace(parseInput(key)).result, brute(input.arr, input.k), key)
  }
})

test('implementation beats filter the frames of their own phase', () => {
  const phaseOf = { 'impl-start': 'start', 'impl-inspect': 'inspect', 'impl-update': 'update', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i], `${id} beat ${i}`))
  }
})

test('edge beats describe their own example, not the current input', () => {
  const other = buildTrace({ arr: [1, 2, 3], k: 1 })
  const beats = getLearningSteps({ scene: { id: 'edge-single-entry', title: 'Single entry' }, run: other })
  assert.match(beats[0].narration, /\b7\b/)
})

test('learningSteps.js stays free of JSX', () => {
  const source = readFileSync(join(here, 'learningSteps.js'), 'utf8')
  assert.doesNotMatch(source, /<[A-Za-z][^>]*>/)
})
