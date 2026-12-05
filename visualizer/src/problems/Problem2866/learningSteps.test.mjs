import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_EXAMPLE_KEYS, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = maxHeights => ({ input: { maxHeights }, ...buildTrace({ maxHeights }) })
const sentences = text => text.split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean).length

// Independent oracle: for each peak, cap both sides with running minima, no stacks.
function oracle(h) {
  let best = 0
  for (let i = 0; i < h.length; i++) {
    let total = h[i]
    let m = h[i]
    for (let k = i - 1; k >= 0; k--) { m = Math.min(m, h[k]); total += m }
    m = h[i]
    for (let k = i + 1; k < h.length; k++) { m = Math.min(m, h[k]); total += m }
    best = Math.max(best, total)
  }
  return best
}

test('requirements has one rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('mountain-rule'))
  for (const id of Object.keys(EDGE_EXAMPLE_KEYS)) assert.ok(requirements.includes(id), id)
  assert.equal(Object.keys(EDGE_EXAMPLE_KEYS).length, 8)
})

test('stage scene counts match the guided contract', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.equal(count('problem'), 2)
  assert.equal(count('intuition') >= 3, true)
  assert.equal(count('alternatives') >= 3, true)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 5)
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('edge-case examples are six authored lists with the expected best totals', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  const expected = { single: 7, tie: 12, descending: 12, ascending: 12, tallBetween: 22, dip: 6 }
  for (const [name, total] of Object.entries(expected)) {
    assert.equal(buildTrace({ maxHeights: edgeExamples[name] }).result, total, name)
    assert.equal(oracle(edgeExamples[name]), total, `oracle ${name}`)
  }
})

test('every text scene narrates two to four sentences', () => {
  const current = run([5, 5, 2, 9, 4])
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation scenes draw their beats only from the matching trace phase', () => {
  const current = run([5, 3, 4, 1, 1].map(v => v + 1))
  const phases = { 'setup-sums': 'setup', 'left-arm': 'left', 'right-arm': 'right', 'peak-total': 'best', result: 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id, source: 'algorithm-trace-filtered' }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, id)
  }
})

test('the walkthrough narrates every trace frame', () => {
  const current = run([2, 4, 1, 3])
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough', source: 'algorithm-trace' }, run: current })
  assert.equal(beats.length, current.frames.length)
})
