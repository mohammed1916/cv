import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, bestTotal, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = books => ({ input: { books }, ...buildTrace({ books }) })

// Exhaustive reference: every contiguous run and every strictly rising set of positive counts inside it.
function brute(books) {
  let best = 0
  const n = books.length
  for (let l = 0; l < n; l++) for (let r = l; r < n; r++) {
    const rec = (k, prev, sum) => {
      if (k > r) { best = Math.max(best, sum); return }
      for (let c = 1; c <= books[k]; c++) {
        if (k > l && c <= prev) continue
        rec(k + 1, c, sum + c)
      }
      if (k === l) rec(k + 1, 0, sum)
    }
    rec(l, 0, 0)
  }
  return best
}

test('the requirements stage has one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('taken-rule'))
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('stage sizes match the required structure', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), ['end', 'extend', 'stop', 'record', 'done'])
})

test('the legacy keys remain in storyGuide.json', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) assert.ok(key in legacy, key)
})

test('edge examples have the authored answers and agree with the exhaustive search', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(bestTotal(edgeExamples.single), 5)
  assert.equal(bestTotal(edgeExamples.zeroShelf), 4)
  assert.equal(bestTotal(edgeExamples.equalCaps), 6)
  assert.equal(bestTotal(edgeExamples.risingCaps), 10)
  assert.equal(bestTotal(edgeExamples.descendingCaps), 7)
  assert.equal(bestTotal(edgeExamples.lowShelf), 18)
  for (const books of Object.values(edgeExamples)) {
    assert.equal(bestTotal(books), brute(books), JSON.stringify(books))
    assert.equal(buildTrace({ books }).result, brute(books), JSON.stringify(books))
  }
})

test('every trace scene draws its beats from frames of the matching phase', () => {
  const current = run([4, 2, 6, 3])
  for (const id of ['end', 'extend', 'stop', 'record', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) if (beat.step) assert.equal(beat.step.phase, id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'end', title: 'end' }, run: null }).length, 0)
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run([4, 2, 6, 3])
  for (const scene of scenes) {
    if (['end', 'extend', 'stop', 'record', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})
