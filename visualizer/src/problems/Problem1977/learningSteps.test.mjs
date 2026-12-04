import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, solve } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = num => ({ input: { num }, ...buildTrace(parseInput(num)) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Exhaustive reference: cut the digits into non-decreasing numbers without leading zeros.
const brute = s => {
  let count = 0
  const rec = (pos, prev) => {
    if (pos === s.length) { count++; return }
    for (let end = pos + 1; end <= s.length; end++) {
      const part = s.slice(pos, end)
      if (part[0] === '0') continue
      const value = BigInt(part)
      if (prev !== null && value < prev) continue
      rec(end, value)
    }
  }
  rec(0, null)
  return count
}

test('stage counts match the guided contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene yields a narrated beat', () => {
  const edges = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edges.length, stage('requirements').scenes.length)
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: run('1234') })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every beat is two to four sentences', () => {
  const current = run('2121')
  for (const stageDef of guide.stages) {
    for (const scene of stageDef.scenes ?? []) {
      for (const beat of getLearningSteps({ scene, run: current })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
      }
    }
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run('1111')
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    const expected = current.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
  }
})

test('authored examples stay within the limit and differ from statement inputs', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  for (const num of ['327', '094', '0']) assert.ok(!inputs.includes(num), num)
})

test('edge examples produce the answers their scenes describe', () => {
  const expected = { leadingZero: 0, zeroInside: 1, repeated: 5, shorterPrevious: 2, equalLength: 3, decreasing: 1 }
  for (const [key, answer] of Object.entries(expected)) {
    const num = edgeExamples[key]
    assert.equal(solve(num), answer, key)
    assert.equal(brute(num), answer, `brute ${key}`)
    assert.equal(buildTrace(parseInput(num)).result, answer, key)
  }
})

test('edge scenes name the answer they compute', () => {
  for (const [scene, key] of [['edge-leading-zero', 'leadingZero'], ['edge-repeated-digits', 'repeated'], ['edge-equal-length', 'equalLength']]) {
    const [beat] = getLearningSteps({ scene: { id: scene, title: scene }, run: null })
    assert.ok(beat.narration.includes(`${edgeExamples[key]}, the answer is ${solve(edgeExamples[key])}`), scene)
  }
  assert.equal(solve('7'), 1)
})
