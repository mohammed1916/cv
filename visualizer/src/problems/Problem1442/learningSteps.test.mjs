import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, IMPLEMENTATION_PHASES, getLearningSteps } from './learningSteps.js'

const dir = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(dir, 'storyGuide.json'), 'utf8')).guidedTutorial
const scenesOf = stage => stage.scenes ?? []
const stage = id => guide.stages.find(s => s.id === id)

// Independent oracle: enumerate i < j ≤ k and compare the two XOR parts directly.
function oracle(arr) {
  const xorRange = (from, to) => { let x = 0; for (let t = from; t < to; t++) x ^= arr[t]; return x }
  let count = 0
  for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) for (let k = j; k < arr.length; k++) {
    if (xorRange(i, j) === xorRange(j, k + 1)) count++
  }
  return count
}

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirement stage has at least 8 edge-case scenes and each one exists as a fixed case', () => {
  const ids = scenesOf(stage('requirements')).map(s => s.id)
  assert.ok(ids.length >= 8)
  for (const id of ids) assert.ok(EDGE_CASES.some(c => c.id === id), `missing edge case ${id}`)
  assert.equal(new Set(ids).size, ids.length)
})

test('intuition, alternatives and selection meet their minimum scene counts', () => {
  assert.ok(scenesOf(stage('intuition')).length >= 3)
  assert.ok(scenesOf(stage('alternatives')).length >= 3)
  assert.equal(scenesOf(stage('selection')).length, 1)
})

test('every scene yields at least one beat with narration', () => {
  for (const s of guide.stages) for (const scene of scenesOf(s)) {
    const run = buildTrace([5, 0, 5, 6])
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
  }
})

test('text scenes narrate in two to four full sentences', () => {
  const textStages = ['problem', 'intuition', 'alternatives', 'selection']
  for (const id of textStages) for (const scene of scenesOf(stage(id))) {
    const [beat] = getLearningSteps({ scene, run: buildTrace([1, 2]) })
    const n = sentences(beat.narration).length
    assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
  }
  for (const scene of scenesOf(stage('requirements'))) {
    const [beat] = getLearningSteps({ scene, run: buildTrace([1, 2]) })
    const n = sentences(beat.narration).length
    assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const c of EDGE_CASES) {
    assert.equal(buildTrace(c.input).result, c.answer, c.id)
    assert.equal(oracle(c.input), c.answer, c.id)
    const [beat] = getLearningSteps({ scene: { id: c.id, title: c.title }, run: buildTrace([9]) })
    assert.ok(beat.narration.includes(`The answer is ${c.answer}`) || beat.narration.includes(`so the answer is ${c.answer}`), c.id)
    assert.deepEqual(beat.edge.input, c.input)
    assert.equal(beat.edge.answer, c.answer)
    assert.deepEqual(parseInput(JSON.stringify(c.input)), c.input)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const run = buildTrace([3, 6, 5, 5, 2])
  for (const scene of scenesOf(stage('implementation'))) {
    const phase = IMPLEMENTATION_PHASES[scene.id]
    assert.ok(phase, `no phase for ${scene.id}`)
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === phase)
    if (expected.length) {
      assert.equal(beats.length, expected.length, scene.id)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i], scene.id))
    } else {
      assert.equal(beats.length, 1)
      assert.equal(beats[0].step, undefined)
    }
  }
})

test('the example inputs in index.jsx are unique, few, and parse', () => {
  const src = readFileSync(join(dir, 'index.jsx'), 'utf8')
  const block = src.slice(src.indexOf('examples: ['), src.indexOf('complexity:'))
  const inputs = [...block.matchAll(/input: '([^']*)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
})
