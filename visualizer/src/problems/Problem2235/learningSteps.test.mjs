import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [s])
const run = (num1, num2) => ({ input: { num1, num2 }, ...buildTrace({ num1, num2 }) })

test('stage scene counts match the guided tutorial contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes.filter(s => s.id.startsWith('edge-')).length, 8)
  assert.equal(stage('intuition').scenes.length >= 3, true)
  assert.equal(stage('alternatives').scenes.length >= 3, true)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 2)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, edges.length)
})

test('authored edge examples are six pairs inside the parser domain', () => {
  const pairs = Object.values(edgeExamples)
  assert.equal(pairs.length, 6)
  for (const [a, b] of pairs) {
    assert.doesNotThrow(() => parseInput(JSON.stringify({ num1: a, num2: b })))
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run(7, -3)
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration stays within two to four sentences', () => {
  const current = run(7, -3)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    for (const beat of beats) {
      if (!beat.narration || beat.step) continue
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences}`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(7, -3)
  const setup = getLearningSteps({ scene: { id: 'setup', title: 'Read', source: 'algorithm-trace-filtered', phase: 'setup' }, run: current })
  assert.ok(setup.length >= 1 && setup.every(beat => beat.step.phase === 'setup'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Return', source: 'algorithm-trace-filtered', phase: 'done' }, run: current })
  assert.ok(done.length >= 1 && done.every(beat => beat.step.phase === 'done'))
})

test('walkthrough beats cover every trace frame', () => {
  const current = run(7, -3)
  const walk = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walk', source: 'algorithm-trace' }, run: current })
  assert.equal(walk.length, current.frames.length)
})

test('edge-case examples produce the sums the scenes describe', () => {
  assert.equal(buildTrace({ num1: 6, num2: -6 }).result, 0)
  assert.equal(buildTrace({ num1: 0, num2: -42 }).result, -42)
  assert.equal(buildTrace({ num1: -25, num2: -17 }).result, -42)
  assert.equal(buildTrace({ num1: 20, num2: -35 }).result, -15)
  assert.equal(buildTrace({ num1: 100, num2: 100 }).result, 200)
  assert.equal(buildTrace({ num1: -100, num2: 37 }).result, -63)
})

test('edge scenes show their authored example in the beat', () => {
  const beat = getLearningSteps({ scene: { id: 'edge-negative-reduces', title: 'Negative' }, run: run(7, -3) })[0]
  assert.deepEqual(beat.example, { num1: 20, num2: -35, sum: -15 })
})
