import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(fileURLToPath(new URL('./storyGuide.json', import.meta.url)), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const run = input => buildTrace(parseInput(input))
const oracle = s => {
  let good = 0
  for (let i = 1; i < s.length; i++) if (new Set(s.slice(0, i)).size === new Set(s.slice(i)).size) good++
  return good
}

test('every authored scene yields beats of two to four sentences', () => {
  for (const input of ['abacab', 'q', 'zzzz']) {
    const r = run(input)
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run: r })
      assert.ok(beats.length >= 1, `${scene.id} yields no beat for ${input}`)
      for (const b of beats) {
        assert.ok(b.narration && b.title, `${scene.id} beat missing text`)
        const n = sentences(b.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${b.narration}`)
      }
    }
  }
})

test('stage sizes match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.deepEqual(stage('problem').scenes.length >= 1, true)
})

test('every edge scene exists in requirements and has an authored edge input', () => {
  const edgeIds = stage('requirements').scenes.map(s => s.id).filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 3)
  assert.deepEqual(Object.keys(EDGE_EXAMPLES).sort(), edgeIds.sort())
  for (const [id, input] of Object.entries(EDGE_EXAMPLES)) {
    const r = run(input)
    assert.equal(r.result, oracle(input), id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: r })
    assert.ok(beats.length >= 1 && sentences(beats[0].narration) >= 2, id)
  }
})

test('scene ids are unique', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('implementation beats filter the matching trace phase', () => {
  const r = run('abacab')
  const phaseOf = { 'build-start': 'start', 'build-prefix': 'prefix', 'build-suffix': 'suffix', 'build-compare': 'compare', 'build-count': 'count', 'build-done': 'done' }
  const implScenes = stage('implementation').scenes
  assert.equal(implScenes.length, Object.keys(phaseOf).length)
  for (const scene of implScenes) {
    const beats = getLearningSteps({ scene, run: r })
    const expected = r.frames.filter(f => f.phase === phaseOf[scene.id])
    if (expected.length) {
      assert.equal(beats.length, expected.length, scene.id)
      beats.forEach((b, k) => assert.equal(b.step, expected[k], scene.id))
    }
  }
  const prefix = getLearningSteps({ scene: { id: 'build-prefix', title: 'p' }, run: r })
  assert.equal(prefix.length, 6)
})

test('a run with no good split gives the count scene a beat', () => {
  const r = run('abc')
  const beats = getLearningSteps({ scene: { id: 'build-count', title: 'c' }, run: r })
  assert.equal(r.result, 0)
  assert.ok(beats.length === 1 && sentences(beats[0].narration) >= 2)
})

test('the longest authored edge input gives 185 good splits', () => {
  assert.equal(run(EDGE_EXAMPLES['edge-boundary']).result, 185)
  assert.equal(run(EDGE_EXAMPLES['edge-all-distinct']).result, 1)
  assert.equal(run(EDGE_EXAMPLES['edge-repeated']).result, 3)
  assert.equal(run(EDGE_EXAMPLES['edge-no-split']).result, 0)
})
