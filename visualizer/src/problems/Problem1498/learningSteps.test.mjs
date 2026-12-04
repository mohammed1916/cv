import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EDGE_CASES, WORKED } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const brute = (nums, target) => {
  let count = 0
  for (let mask = 1; mask < 1 << nums.length; mask++) {
    const chosen = nums.filter((_, i) => mask & (1 << i))
    if (Math.min(...chosen) + Math.max(...chosen) <= target) count++
  }
  return count % 1000000007
}

test('guided stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirement stage has at least 8 edge scenes, each with a fixed example', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8)
  assert.deepEqual(ids.filter(id => id.startsWith('edge-')).sort(), Object.keys(EDGE_CASES).sort())
  for (const scene of stage('requirements').scenes) assert.ok(scene.title)
})

test('intuition, alternatives and selection meet the scene counts', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.ok(stage('alternatives').scenes.some(s => s.id === 'alt-brute-force'))
})

test('every scene in the guide yields at least one beat with 2 to 4 sentences of narration', () => {
  const run = buildTrace(WORKED)
  for (const st of guide.stages) {
    if (st.source === 'algorithm-trace') continue
    for (const scene of st.scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat`)
      for (const beat of beats) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('edge scenes state the answer that the solver and the brute-force oracle give', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    const run = buildTrace({ nums: edge.nums, target: edge.target })
    assert.equal(run.result, edge.answer, id)
    assert.equal(brute(edge.nums, edge.target), edge.answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beat.narration.includes(`The answer is ${edge.answer}.`), id)
  }
})

test('implementation scenes draw beats from the matching trace phases', () => {
  const run = buildTrace(WORKED)
  const expected = { 'impl-start': 'start', 'impl-shrink': 'shrink', 'impl-count': 'count', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
    }
    const framesOfPhase = run.frames.filter(f => f.phase === phase).length
    if (framesOfPhase) assert.equal(beats.length, framesOfPhase, id)
  }
})

test('implementation scenes still yield a beat when the input has no frame of that kind', () => {
  const run = buildTrace({ nums: [1, 2, 3], target: 100 })
  assert.equal(run.frames.some(f => f.phase === 'shrink'), false)
  const beats = getLearningSteps({ scene: { id: 'impl-shrink', title: 'x' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, null)
})

test('the worked example and the example list stay within six distinct inputs', async () => {
  const source = readFileSync(fileURLToPath(new URL('./index.jsx', import.meta.url)), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']+)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  assert.deepEqual(buildTrace(WORKED).input, WORKED)
  assert.equal(buildTrace(WORKED).result, 10)
})
