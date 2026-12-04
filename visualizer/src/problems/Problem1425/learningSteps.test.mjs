import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace } from './algorithm.js'
import { EDGE_CASES, TEXT, IMPLEMENTATION, getLearningSteps } from './learningSteps.js'
import { readFileSync } from 'node:fs'

const storyguide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))

const REQUIREMENT_IDS = ['single-number', 'all-negative', 'one-step-gap', 'full-window', 'skip-negative', 'expired-index', 'tied-values', 'extreme-values']
const guide = storyguide.guidedTutorial
const scenesOf = stageId => guide.stages.find(stage => stage.id === stageId).scenes
const runFor = input => buildTrace(input)

// Brute-force oracle over nonempty index subsets, used to confirm each edge answer.
function oracle({ nums, k }) {
  let best = -Infinity
  for (let mask = 1; mask < 1 << nums.length; mask++) {
    const chosen = nums.map((_, i) => i).filter(i => mask & (1 << i))
    if (chosen.some((c, j) => j > 0 && c - chosen[j - 1] > k)) continue
    best = Math.max(best, chosen.reduce((s, i) => s + nums[i], 0))
  }
  return best
}

test('every requirement edge scene exists in the story guide', () => {
  const ids = scenesOf('requirements').map(scene => scene.id)
  for (const id of REQUIREMENT_IDS) assert.ok(ids.includes(id), id)
  assert.ok(ids.length >= 8)
  assert.deepEqual(Object.keys(EDGE_CASES).sort(), [...REQUIREMENT_IDS].sort())
})

test('stages appear in the required order with the trace walkthrough last', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
})

test('every scene has a short id and title and yields at least one beat', () => {
  const run = runFor(EDGE_CASES['one-step-gap'].input)
  for (const stage of guide.stages) {
    for (const scene of stage.scenes ?? []) {
      assert.ok(/^[a-z][a-z-]*$/.test(scene.id), scene.id)
      assert.ok(scene.title, scene.id)
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.narration), scene.id)
    }
  }
})

test('text scenes narrate with two to four full sentences', () => {
  for (const [id, sentences] of Object.entries(TEXT)) {
    assert.ok(sentences.length >= 2 && sentences.length <= 4, id)
    for (const sentence of sentences) assert.match(sentence, /[.!?]$/, id)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const run = runFor({ nums: [4, -2, 5, -1, 3], k: 2 })
  const implementation = scenesOf('implementation')
  assert.deepEqual(implementation.map(scene => scene.id), Object.keys(IMPLEMENTATION))
  for (const scene of implementation) {
    const phase = IMPLEMENTATION[scene.id].phase
    const beats = getLearningSteps({ scene, run })
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, scene.id)
    }
    if (phase !== 'expire') assert.ok(beats.some(beat => beat.step), scene.id)
  }
  const expireBeats = getLearningSteps({ scene: { id: 'expire-window', title: 'x' }, run })
  assert.ok(expireBeats.length >= 1)
})

test('each requirement edge example gives the answer its scene states', () => {
  for (const id of REQUIREMENT_IDS) {
    const { input, expected } = EDGE_CASES[id]
    const trace = runFor(input)
    assert.equal(trace.result, expected, id)
    assert.equal(oracle(input), expected, `oracle ${id}`)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(String(expected)), id)
  }
})

test('requirement edge scenes return an edge beat that names the case', () => {
  for (const id of REQUIREMENT_IDS) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beat.edge, id)
  }
})
