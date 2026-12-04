import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps, IMPLEMENTATION_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(fileURLToPath(new URL('./storyGuide.json', import.meta.url)), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = (stage, id) => stages.find(s => s.id === stage).scenes.find(s => s.id === id)
const allScenes = stages.flatMap(s => s.scenes ?? [])
// Runs covering every trace phase: edge-late-run reaches found; edge-short finishes with done.
const runs = [buildTrace(EDGE_EXAMPLES['edge-late-run']), buildTrace(EDGE_EXAMPLES['edge-short'])]
const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stages appear in the required order', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  const count = id => stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 6)
})

test('every scene yields at least one beat', () => {
  for (const scene of allScenes) {
    if (scene.id in IMPLEMENTATION_PHASES) {
      const implBeats = runs.flatMap(run => getLearningSteps({ scene, run }))
      assert.ok(implBeats.length >= 1, scene.id)
      continue
    }
    for (const run of runs) assert.ok(getLearningSteps({ scene, run }).length >= 1, scene.id)
  }
})

test('every beat is two to four sentences', () => {
  for (const scene of allScenes) {
    for (const run of runs) {
      for (const beat of getLearningSteps({ scene, run })) {
        const n = sentenceCount(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id}: ${n} sentences`)
      }
    }
  }
})

test('edge scenes exist and each has an example input', () => {
  const edges = allScenes.filter(s => s.id.startsWith('edge-'))
  assert.ok(edges.length >= 5)
  for (const scene of edges) assert.ok(Array.isArray(EDGE_EXAMPLES[scene.id]), scene.id)
})

test('examples are at most six, unique and valid for the parser', () => {
  const inputs = Object.values(EDGE_EXAMPLES).map(v => JSON.stringify(v))
  assert.ok(inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const values of Object.values(EDGE_EXAMPLES)) assert.ok(values.length >= 1 && values.length <= 20)
})

test('implementation beats filter the matching trace frames', () => {
  for (const run of runs) {
    for (const [sceneId, phase] of Object.entries(IMPLEMENTATION_PHASES)) {
      const beats = getLearningSteps({ scene: sceneOf('implementation', sceneId), run })
      const expected = run.frames.filter(f => f.phase === phase)
      assert.equal(beats.length, expected.length, sceneId)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i], sceneId))
    }
  }
})

test('the walkthrough stage has no authored scenes', () => {
  assert.equal(stages.at(-1).scenes, undefined)
})
