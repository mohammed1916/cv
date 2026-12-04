import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, boundaryBalances, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = input => ({ input, ...buildTrace(input) })
const EDGE_SCENES = {
  'edge-full-equal': 'fullEqual',
  'edge-no-match': 'noMatch',
  'edge-one-equal-position': 'oneEqualPosition',
  'edge-single-element': 'singleElement',
  'edge-earliest-boundary': 'earliestBoundary',
}

test('the guide has every required stage with its minimum scene count', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge case has its own scene that yields a beat', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edgeIds = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 6, 'at least six edge-case scenes')
  for (const id of edgeIds) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats[0].narration.split('. ').length >= 1, id)
  }
})

test('every non-trace scene yields narrated beats with 2 to 4 sentences', () => {
  for (const scene of guide.stages.flatMap(s => s.scenes ?? [])) {
    if (scene.id === 'start' || scene.id === 'extend' || scene.id === 'match' || scene.id === 'done') continue
    const beats = getLearningSteps({ scene, run: run({ nums1: [1, 0, 1, 0], nums2: [0, 1, 0, 1] }) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=\.)\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation scenes take their beats from the matching trace phase', () => {
  const current = run({ nums1: [1, 0, 1, 0], nums2: [0, 1, 0, 1] })
  for (const phase of ['start', 'extend', 'match', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.ok(beats.length >= 1, phase)
    for (const beat of beats) {
      assert.equal(beat.step.phase, phase)
      assert.ok(current.frames.includes(beat.step))
    }
  }
  const matches = getLearningSteps({ scene: { id: 'match', title: 'match' }, run: current })
  assert.equal(matches.length, current.frames.filter(f => f.phase === 'match').length)
})

test('the no-match input produces no match beats and a zero answer', () => {
  const none = run(edgeExamples.noMatch)
  assert.equal(none.result, 0)
  const beats = getLearningSteps({ scene: { id: 'match', title: 'match' }, run: none })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge examples produce the answers their scenes describe', () => {
  const expected = { fullEqual: 4, noMatch: 0, oneEqualPosition: 1, singleElement: 1, earliestBoundary: 4 }
  for (const [name, answer] of Object.entries(expected)) {
    assert.equal(buildTrace(edgeExamples[name]).result, answer, name)
  }
  for (const [sceneId, key] of Object.entries(EDGE_SCENES)) {
    const beat = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: null })[0]
    assert.match(beat.narration, new RegExp(`the answer is ${expected[key]}\\.`), sceneId)
  }
})

test('full-equal example ends with the balance back at zero, and the widest interval is the whole array', () => {
  const balances = boundaryBalances(edgeExamples.fullEqual.nums1, edgeExamples.fullEqual.nums2)
  assert.equal(balances[balances.length - 1], 0)
  assert.equal(buildTrace(edgeExamples.fullEqual).result, edgeExamples.fullEqual.nums1.length)
})

test('at most six authored inputs are exported', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
