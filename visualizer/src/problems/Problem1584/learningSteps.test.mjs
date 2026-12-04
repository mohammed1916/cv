import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ points: [[1, 6], [4, 2], [7, 9], [2, 0], [5, 5]] })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('every scene yields at least one beat with a narration and title', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('every narrated beat is two to four sentences', () => {
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('edge scenes exist for every example and the stage counts match the brief', () => {
  const requirementIds = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(requirementIds.length >= 8)
  for (const id of Object.keys(edgeExamples)) assert.ok(requirementIds.includes(id), id)
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 5)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'impl-start': 'start', 'impl-pick': 'pick', 'impl-attach': 'attach', 'impl-relax': 'relax', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const picks = getLearningSteps({ scene: { id: 'impl-pick', title: 'x' }, run: current })
  assert.equal(picks.length, current.input.points.length)
})

test('single point run gives a fallback beat for the empty relax phase', () => {
  const single = run(edgeExamples['edge-one-point'])
  const beats = getLearningSteps({ scene: { id: 'impl-relax', title: 'Relax' }, run: single })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples state the answer the trace produces', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    const answer = buildTrace(input).result
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: run(input) })
    assert.ok(beat.narration.endsWith(`The minimum total is ${answer}.`), id)
  }
  assert.equal(buildTrace(edgeExamples['edge-one-point']).result, 0)
  assert.equal(buildTrace(edgeExamples['edge-two-points']).result, 9)
  assert.equal(buildTrace(edgeExamples['edge-collinear']).result, 9)
  assert.equal(buildTrace(edgeExamples['edge-negative-coordinates']).result, 19)
  assert.equal(buildTrace(edgeExamples['edge-ties']).result, 6)
  assert.equal(buildTrace(edgeExamples['edge-hub-centre']).result, 40)
})

test('edge examples are distinct and parse as valid inputs', () => {
  const keys = Object.values(edgeExamples).map(input => JSON.stringify(input))
  assert.equal(new Set(keys).size, keys.length)
  for (const input of Object.values(edgeExamples)) assert.doesNotThrow(() => parseInput(JSON.stringify(input)))
})
