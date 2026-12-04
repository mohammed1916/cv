import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenesOf = stageId => guide.stages.find(s => s.id === stageId).scenes
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const sample = buildTrace({ nums: [3, 8, 5, 6, 2], limit: 3 })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

function oracle(nums, limit) {
  let best = 0
  for (let i = 0; i < nums.length; i++) for (let j = i; j < nums.length; j++) {
    const part = nums.slice(i, j + 1)
    if (Math.max(...part) - Math.min(...part) <= limit) best = Math.max(best, part.length)
  }
  return best
}

test('the requirements stage covers every edge scene', () => {
  const ids = new Set(scenesOf('requirements').map(s => s.id))
  assert.ok(ids.size >= 8)
  for (const id of Object.keys(EDGE_CASES)) assert.ok(ids.has(id), id)
})

test('intuition, alternatives and selection meet their minimum scene counts', () => {
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
})

test('every scene yields at least one beat', () => {
  for (const scene of allScenes) {
    assert.ok(getLearningSteps({ scene, run: sample }).length >= 1, scene.id)
  }
})

test('text beats are two to four full sentences', () => {
  for (const scene of allScenes) {
    for (const beat of getLearningSteps({ scene, run: sample })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id}: ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'extend-window': 'extend', 'shrink-window': 'shrink', 'record-length': 'record' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length > 0, id)
    for (const beat of beats) assert.equal(beat.step.phase, phase, id)
  }
  const frames = sample.frames.filter(f => f.phase === 'shrink').length
  assert.equal(getLearningSteps({ scene: { id: 'shrink-window', title: '' }, run: sample }).length, frames)
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, spec] of Object.entries(EDGE_CASES)) {
    const beat = getLearningSteps({ scene: { id, title: id } })[0]
    if (spec.text) {
      assert.throws(() => parseInput(spec.text), /between 1 and 30/, id)
      continue
    }
    const parsed = parseInput(JSON.stringify(spec.input))
    assert.equal(buildTrace(parsed).result, spec.answer, id)
    assert.equal(oracle(parsed.nums, parsed.limit), spec.answer, id)
    assert.ok(beat.narration.includes(String(spec.answer)), id)
  }
})
