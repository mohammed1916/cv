import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExamples, IMPLEMENTATION_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const sceneIds = id => (stage(id).scenes ?? []).map(s => s.id)
const allScenes = stages.flatMap(s => s.scenes ?? [])

const runFor = scene => buildTrace(parseInput(edgeExamples[scene.id] ?? examples[0].input))

function sentenceCount(text) {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean).length
}

test('1637 guided stages are in the required order', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('1637 stage scene counts meet the brief', () => {
  assert.equal(sceneIds('problem').length, 2)
  assert.ok(sceneIds('requirements').length >= 8)
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
  assert.equal(sceneIds('implementation').length, Object.keys(IMPLEMENTATION_PHASES).length)
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('1637 every scene yields beats of two to four sentences', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: runFor(scene) })
    assert.ok(beats.length >= 1, `scene ${scene.id} yields a beat`)
    for (const beat of beats) {
      const n = sentenceCount(beat.narration)
      assert.ok(n >= 2 && n <= 4, `scene ${scene.id} has ${n} sentences`)
    }
  }
})

test('1637 edge scenes exist and have authored inputs with correct answers', () => {
  const edges = sceneIds('requirements').filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 3)
  const expected = { 'edge-all-same-x': 0, 'edge-repeated-x': 3, 'edge-two-points': 5, 'edge-large-coordinates': 1999999999 }
  for (const id of edges) {
    assert.ok(edgeExamples[id], `edge input for ${id}`)
    assert.equal(buildTrace(parseInput(edgeExamples[id])).result, expected[id])
  }
})

test('1637 examples are at most six, unique, and not repeated by edge inputs', () => {
  assert.ok(examples.length <= 6)
  const inputs = examples.map(e => e.input)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of Object.values(edgeExamples)) assert.ok(!inputs.includes(text))
})

test('1637 implementation beats filter the matching trace frames', () => {
  const run = buildTrace(parseInput(examples[0].input))
  for (const [sceneId, phase] of Object.entries(IMPLEMENTATION_PHASES)) {
    const scene = allScenes.find(s => s.id === sceneId)
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, `${sceneId} has one beat per ${phase} frame`)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k]))
  }
  const gapBeats = getLearningSteps({ scene: { id: 'impl-gap', title: 'Gap' }, run })
  assert.equal(gapBeats.length, run.xs.length - 1)
  assert.equal(getLearningSteps({ scene: { id: 'impl-sort', title: 'Sort' } }).length, 0)
})
