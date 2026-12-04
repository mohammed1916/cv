import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, IMPLEMENTATION_KINDS, getLearningSteps } from './learningSteps.js'

const storyguide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
// Definition examples live in index.jsx (JSX), so read the single-quoted input strings from its source.
const indexSource = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
const examples = [...indexSource.matchAll(/input: '([^']*)'/g)].map(m => ({ input: m[1] }))

const stage = id => storyguide.guidedTutorial.stages.find(s => s.id === id)
const scenesOf = id => stage(id).scenes
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('guided tutorial has the required stages in order', () => {
  assert.deepEqual(storyguide.guidedTutorial.stages.map(s => s.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene exists and has a fixed example', () => {
  const ids = scenesOf('requirements').map(s => s.id)
  assert.ok(ids.length >= 8)
  for (const id of ids) {
    assert.ok(EDGE_CASES[id], `missing edge case ${id}`)
    assert.ok(parseInput(JSON.stringify(EDGE_CASES[id].input)))
  }
  assert.deepEqual(new Set(ids), new Set(Object.keys(EDGE_CASES)))
})

test('stage minimums are met', () => {
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
})

test('every scene yields at least one beat with narration', () => {
  for (const s of storyguide.guidedTutorial.stages) {
    for (const scene of s.scenes ?? []) {
      const beats = getLearningSteps({ scene, run: buildTrace({ nums: [1, 0, 0, 1], k: 2 }) })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
    }
  }
})

test('text scenes narrate in two to four full sentences', () => {
  for (const s of ['problem', 'requirements', 'intuition', 'alternatives', 'selection']) {
    for (const scene of scenesOf(s)) {
      for (const beat of getLearningSteps({ scene, run: null })) {
        const n = sentences(beat.narration).length
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching frame kinds', () => {
  const run = buildTrace({ nums: [1, 0, 0, 1, 1, 0, 1], k: 2 })
  for (const scene of scenesOf('implementation')) {
    const kinds = IMPLEMENTATION_KINDS[scene.id]
    assert.ok(kinds, `no kinds for ${scene.id}`)
    for (const beat of getLearningSteps({ scene, run })) {
      if (beat.step) assert.ok(kinds.includes(beat.step.kind), `${scene.id} got ${beat.step.kind}`)
    }
  }
  const remembered = getLearningSteps({ scene: { id: 'remember-one', title: 'x' }, run })
  assert.equal(remembered.length, run.frames.filter(f => f.kind === 'remember').length)
})

test('edge examples give the answers the scenes state', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    assert.equal(buildTrace(edge.input).result, edge.answer, id)
    assert.match(edge.narration, new RegExp(`answer is ${edge.answer}\\.`), id)
  }
})

test('definition examples are valid, unique and at most six', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(e => e.input)).size, examples.length)
  for (const example of examples) assert.ok(parseInput(example.input))
})
