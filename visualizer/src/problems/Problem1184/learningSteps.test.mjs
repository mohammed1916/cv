import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, arcs, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ distance: [3, 1, 4, 1, 5], start: 1, destination: 4 })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
})

test('stage counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 5)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields at least one beat, and text scenes use 2 to 4 sentences', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
    if (stage('implementation').scenes.includes(scene)) continue
    for (const beat of beats) {
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'order-stops': 'start', 'loop-total': 'circle', 'forward-gap': 'forward', 'other-side': 'compare', 'shorter-side': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'loop-total', title: 'x' }, run: current }).length, 5)
})

test('same-stop run gives a fallback beat for the empty forward walk', () => {
  const beats = getLearningSteps({ scene: { id: 'forward-gap', title: 'Forward' }, run: run(edgeExamples['edge-same-stop']) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples produce the answers their scenes state', () => {
  for (const [id, input] of Object.entries(edgeExamples)) {
    const answer = buildTrace(input).result
    assert.equal(answer, arcs(input).result, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: run(input) })
    assert.ok(beat.narration.includes(`shorter one is ${answer}.`), id)
  }
  assert.equal(buildTrace(edgeExamples['edge-equal-arcs']).result, 8)
  assert.equal(buildTrace(edgeExamples['edge-zero-length']).result, 2)
  assert.equal(buildTrace(edgeExamples['edge-large-values']).result, 19999)
})
