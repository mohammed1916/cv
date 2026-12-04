import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, TEXT, IMPLEMENTATION_PHASES, getLearningSteps } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneIdsOf = id => stages.find(stage => stage.id === id).scenes.map(scene => scene.id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const run9 = buildTrace(9)

test('stage order matches the guided tutorial contract', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('scene counts meet the minimums', () => {
  assert.ok(sceneIdsOf('requirements').length >= 8)
  assert.ok(sceneIdsOf('intuition').length >= 3)
  assert.ok(sceneIdsOf('alternatives').length >= 3)
  assert.equal(sceneIdsOf('selection').length, 1)
  assert.equal(sceneIdsOf('implementation').length, Object.keys(IMPLEMENTATION_PHASES).length)
})

test('every requirement edge scene exists and has a fixed example or rule text', () => {
  for (const id of sceneIdsOf('requirements')) {
    const known = id in EDGE_CASES || id === 'rejected-input'
    assert.ok(known, `unknown requirement scene ${id}`)
    assert.ok(TEXT[id], `no text for ${id}`)
  }
})

test('every edge example gives the answer its scene states', () => {
  for (const [id, { n, answer }] of Object.entries(EDGE_CASES)) {
    assert.equal(buildTrace(n).result, answer, `${id} with n=${n}`)
  }
  assert.equal(EDGE_CASES['one-stone'].n, 1)
  assert.throws(() => parseInput('0'), /1 to 60/)
  assert.throws(() => parseInput('61'), /1 to 60/)
  assert.throws(() => parseInput('2.5'), /whole number/)
})

test('every scene yields at least one beat with two to four sentences of narration', () => {
  for (const stage of stages) {
    for (const scene of stage.scenes ?? []) {
      const beats = getLearningSteps({ scene, run: run9 })
      assert.ok(beats.length >= 1, `${scene.id} has no beats`)
      for (const beat of beats) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  for (const scene of stages.find(stage => stage.id === 'implementation').scenes) {
    const phase = IMPLEMENTATION_PHASES[scene.id]
    assert.ok(phase, `no phase for ${scene.id}`)
    const beats = getLearningSteps({ scene, run: run9 })
    const expected = run9.frames.filter(frame => frame.phase === phase).length
    assert.equal(beats.length, expected, scene.id)
    for (const beat of beats) assert.equal(beat.step.phase, phase)
  }
})

test('the page examples are unique, at most six, and parse with the solver input rules', () => {
  const source = readFileSync(join(here, 'index.jsx'), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.equal(buildTrace(parseInput(input)).result !== undefined, true, input)
})
