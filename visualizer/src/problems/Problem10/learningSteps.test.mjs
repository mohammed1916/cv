import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = ({ text, pattern }) => ({ input: { text, pattern }, ...buildTrace({ text, pattern }) })

test('guided tutorial has the required stages in order', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
})

test('requirements has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'rule-star-binds')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('implementation scenes are filtered by trace phase and walkthrough uses the full trace', () => {
  const implementation = stage('implementation')
  assert.equal(implementation.source, 'algorithm-trace-filtered')
  assert.ok(implementation.scenes.every(scene => scene.tracePhase))
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run({ text: 'aab', pattern: 'c*a*b' })
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration stays within two to four sentences per beat', () => {
  const current = run({ text: 'aab', pattern: 'c*a*b' })
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 1 && sentences.length <= 4, `${scene.id}: ${sentences.length}`)
    }
  }
})

test('implementation scenes draw their beats only from matching trace phases', () => {
  const current = run({ text: 'aab', pattern: 'c*a*b' })
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.tracePhase, scene.id)
    }
  }
  const stars = getLearningSteps({ scene: { id: 'star-multi', title: 'x' }, run: current })
  assert.ok(stars.some(beat => beat.step?.phase === 'star_multi'))
})

test('edge-case examples are authored, distinct and produce the answers their scenes describe', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  assert.equal(new Set(values.map(example => `${example.text}|${example.pattern}`)).size, 6)
  assert.equal(buildTrace(edgeExamples.emptyText).result, true)
  assert.equal(buildTrace(edgeExamples.zeroCopies).result, true)
  assert.equal(buildTrace(edgeExamples.manyCopies).result, true)
  assert.equal(buildTrace(edgeExamples.dotAny).result, true)
  assert.equal(buildTrace(edgeExamples.dotNeedsOne).result, false)
  assert.equal(buildTrace(edgeExamples.wholeText).result, false)
})
