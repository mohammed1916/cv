import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)
const samples = [
  buildTrace(parseInput('{"n":5,"roads":[[0,2],[1,2],[2,3],[2,4],[3,4]]}')),
  buildTrace(parseInput('{"n":4,"roads":[[0,1],[2,3]]}')),
  buildTrace(parseInput('{"n":3,"roads":[]}')),
]

test('stage counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 6)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
  for (const id of ids.filter(id => id.startsWith('edge-'))) assert.ok(edgeExamples[id], id)
})

test('edge example inputs are distinct and at most six', () => {
  const keys = Object.values(edgeExamples).map(input => JSON.stringify(input))
  assert.ok(keys.length <= 6)
  assert.equal(new Set(keys).size, keys.length)
})

test('every scene yields a beat with 2 to 4 sentences, on every sample run', () => {
  for (const run of samples) {
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) {
        const count = sentences(beat.narration).length
        assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
      }
    }
  }
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace(parseInput('{"n":5,"roads":[[0,2],[1,2],[2,3],[2,4],[3,4]]}'))
  for (const scene of stage('implementation').scenes) {
    const phase = { 'impl-start': 'start', 'impl-count': 'count', 'impl-pair': 'pair', 'impl-direct': 'direct', 'impl-best': 'best', 'impl-done': 'done' }[scene.id]
    const expected = run.frames.filter(f => f.phase === phase)
    const beats = getLearningSteps({ scene, run })
    if (expected.length) {
      assert.equal(beats.length, expected.length, scene.id)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
    }
  }
})

test('direct-subtraction beats appear only when a pair shares a road', () => {
  const shared = buildTrace(parseInput('{"n":3,"roads":[[0,1],[1,2],[0,2]]}'))
  const none = buildTrace(parseInput('{"n":3,"roads":[]}'))
  const scene = { id: 'impl-direct', title: 'Shared road' }
  assert.ok(getLearningSteps({ scene, run: shared }).every(b => b.step?.phase === 'direct'))
  assert.equal(getLearningSteps({ scene, run: shared }).length, 3)
  assert.equal(getLearningSteps({ scene, run: none })[0].step, undefined)
})

test('edge scenes give the expected answers', () => {
  const answers = { 'edge-no-roads': 0, 'edge-single-road': 1, 'edge-shared-road': 3, 'edge-disjoint-hubs': 2, 'edge-two-hubs': 4, 'edge-isolated-city': 2 }
  for (const [id, rank] of Object.entries(answers)) {
    const beat = getLearningSteps({ scene: { id, title: id }, run: null })[0]
    assert.match(beat.narration, new RegExp(`rank ${rank}\\b`), id)
    assert.equal(buildTrace(edgeExamples[id]).result, rank, id)
  }
})
