import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, countWays, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('stage counts match the guided contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('requirements has one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids[0], 'rule-count-pairs')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('implementation scenes are filtered by trace phase', () => {
  const impl = stage('implementation').scenes
  assert.deepEqual(impl.map(s => s.phase), ['setup', 'count', 'done'])
  assert.ok(impl.every(s => s.source === 'algorithm-trace-filtered'))
})

test('there are six authored example inputs with the expected answers', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  for (const example of values) assert.equal(countWays(example), buildTrace(example).result)
  assert.equal(countWays(edgeExamples.zeroBudget), 1)
  assert.equal(countWays(edgeExamples.bothTooExpensive), 1)
  assert.equal(countWays(edgeExamples.onlyPencilsFit), 3)
  assert.equal(countWays(edgeExamples.equalPrices), 10)
  assert.equal(countWays(edgeExamples.exactFit), 10)
  assert.equal(countWays(edgeExamples.cheapPencils), 85)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run({ total: 12, cost1: 4, cost2: 3 })
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const current = run({ total: 12, cost1: 4, cost2: 3 })
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step.phase === scene.phase), scene.id)
  }
})
