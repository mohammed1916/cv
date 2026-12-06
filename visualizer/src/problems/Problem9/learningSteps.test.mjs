import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const stage = id => guide.stages.find(item => item.id === id)

// Independent oracle: decimal digits read the same both ways; negative numbers never do.
const oracle = x => x >= 0 && String(x) === String(x).split('').reverse().join('')

test('requirements stage has one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
  assert.equal(ids.filter(id => !id.startsWith('edge-')).length, 1)
})

test('stage counts meet the contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields a narrated beat of 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (stage('implementation').scenes.includes(scene)) continue
    const beats = getLearningSteps({ scene, run: buildTrace(edgeExamples.evenLength) })
    assert.ok(beats.length >= 1, scene.id)
    const sentences = beats[0].narration.split(/(?<=[.!?])\s+/).filter(Boolean)
    assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length}`)
  }
})

test('implementation scenes draw beats from their matching trace phase', () => {
  const run = buildTrace(edgeExamples.oddLength)
  const build = getLearningSteps({ scene: { id: 'move-digit', title: 'Move' }, run })
  assert.ok(build.length > 0 && build.every(beat => beat.step.phase === 'build'))
  const negative = getLearningSteps({ scene: { id: 'early-exit-negative', title: 'Negative' }, run })
  assert.equal(negative.length, 1)
  assert.equal(negative[0].step, undefined)
})

test('edgeExamples are six authored inputs with the answers their scenes describe', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const value of Object.values(edgeExamples)) assert.equal(buildTrace(value).result, oracle(value), String(value))
  assert.equal(buildTrace(edgeExamples.negative).result, false)
  assert.equal(buildTrace(edgeExamples.trailingZero).result, false)
  assert.equal(buildTrace(edgeExamples.nearMiss).result, false)
})
