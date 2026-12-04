import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_SCENES, edgeAnswers, edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(s => s.id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const IMPLEMENTATION = { 'start-roots': 'setup', 'link-multiples': 'link', 'check-pairs': 'query' }
const sample = { n: 10, threshold: 2, queries: [[3, 9], [5, 7]] }
const gcd = (a, b) => (b ? gcd(b, a % b) : a)

// Independent oracle: link every pair whose gcd is above the threshold, then compare groups.
function oracle({ n, threshold, queries }) {
  const group = Array.from({ length: n + 1 }, (_, c) => c)
  const find = x => (group[x] === x ? x : find(group[x]))
  for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (gcd(a, b) > threshold) group[find(a)] = find(b)
  return queries.map(([a, b]) => find(a) === find(b))
}

test('the guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirements stage has at least eight scenes, with each edge case as its own scene', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8, `found ${ids.length}`)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
  for (const id of Object.keys(EDGE_SCENES)) assert.ok(ids.includes(id), id)
})

test('intuition and alternatives have at least three scenes, selection exactly one', () => {
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
})

test('every scene has a short id and a title', () => {
  for (const scene of allScenes) {
    assert.ok(/^[a-z-]+$/.test(scene.id), scene.id)
    assert.ok(scene.title, scene.id)
  }
})

test('every scene yields beats of two to four sentences, with the trace scenes drawn from their phases', () => {
  const current = buildTrace(sample)
  for (const scene of allScenes) {
    if (scene.id === 'walkthrough') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats filter the matching trace frames', () => {
  const current = buildTrace(sample)
  for (const [id, phase] of Object.entries(IMPLEMENTATION)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, frames[k], id))
  }
})

test('a run without link frames still gives an implementation beat', () => {
  const current = buildTrace({ n: 4, threshold: 4, queries: [[1, 2]] })
  const beats = getLearningSteps({ scene: { id: 'link-multiples', title: 'Link' }, run: current })
  assert.equal(beats.length, 1)
  assert.ok(sentences(beats[0].narration) >= 2)
})

test('edge scenes show examples whose answers match the expected values and the oracle', () => {
  for (const [scene, key] of Object.entries(EDGE_SCENES)) {
    const input = edgeExamples[key]
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.deepEqual(run.result, edgeAnswers[key], `${scene} expected answers`)
    assert.deepEqual(run.result, oracle(input), `${scene} oracle`)
    assert.ok(getLearningSteps({ scene: { id: scene, title: scene }, run }).length === 1, scene)
  }
})

test('edge example inputs are distinct and inside the parser limits', () => {
  const keys = Object.values(edgeExamples).map(e => JSON.stringify(e))
  assert.equal(new Set(keys).size, keys.length)
  for (const input of Object.values(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(input)))
  }
})
