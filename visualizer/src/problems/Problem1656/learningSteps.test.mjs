import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id).scenes
const allScenes = stages.flatMap(stage => stage.scenes ?? [])

// A run that visits every trace phase: start, store, release (twice), done.
const sample = buildTrace(parseInput(JSON.stringify({ n: 3, inserts: [[2, 'bb'], [1, 'aa'], [3, 'cc']] })))

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage order and counts match the brief', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every scene id is unique', () => {
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, `${scene.id} yields no beat`)
    for (const beat of beats) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('edge scenes exist, are in requirements, and have an authored example', () => {
  const edgeIds = scenesOf('requirements').map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 3)
  for (const id of edgeIds) assert.ok(EDGE_EXAMPLES[id], `${id} has no example`)
})

test('edge examples are distinct and within the parser limits', () => {
  const inputs = Object.values(EDGE_EXAMPLES).map(example => JSON.stringify(example.input))
  assert.equal(new Set(inputs).size, inputs.length)
  assert.ok(inputs.length <= 6)
  for (const example of Object.values(EDGE_EXAMPLES)) assert.doesNotThrow(() => parseInput(JSON.stringify(example.input)))
})

test('edge examples produce the expected chunks', () => {
  const chunksOf = id => buildTrace(parseInput(JSON.stringify(EDGE_EXAMPLES[id].input))).result
  assert.deepEqual(chunksOf('edge-first-slot-late'), [[], [], ['xx', 'yy', 'zz']])
  assert.deepEqual(chunksOf('edge-exact-order'), [['ab'], ['cd'], ['ef']])
  assert.deepEqual(chunksOf('edge-single-slot'), [['q']])
  assert.deepEqual(chunksOf('edge-equal-values'), [[], [], ['a', 'a', 'a']])
  assert.deepEqual(chunksOf('edge-no-inserts'), [])
})

test('implementation scenes filter the frames of their own phase', () => {
  const impl = scenesOf('implementation')
  assert.equal(impl.length, 4)
  for (const scene of impl) {
    const phase = scene.id.replace('impl-', '')
    const beats = getLearningSteps({ scene, run: sample })
    const expected = sample.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, `${scene.id} beat count`)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('store and release beats cover the right inserted values', () => {
  const stores = getLearningSteps({ scene: { id: 'impl-store', title: 'Store' }, run: sample })
  assert.deepEqual(stores.map(beat => beat.step.snapshot.key), [2, 1, 3])
  const releases = getLearningSteps({ scene: { id: 'impl-release', title: 'Release' }, run: sample })
  assert.deepEqual(releases.map(beat => beat.step.snapshot.chunk), [[], ['aa', 'bb'], ['cc']])
})

test('implementation scenes yield no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'impl-store', title: 'Store' }, run: undefined }), [])
})
