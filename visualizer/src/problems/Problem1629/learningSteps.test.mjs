import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneList = guide.stages.filter(s => !s.source).flatMap(s => s.scenes.map(scene => ({ ...scene, stage: s.id })))
const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runOf = input => buildTrace(parseInput(input))

test('stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene counts meet the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  const ids = sceneList.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields beats of two to four sentences on several inputs', () => {
  const inputs = [examples[0].input, examples[3].input, examples[5].input, ...Object.values(edgeExamples)]
  for (const input of inputs) {
    const run = runOf(input)
    for (const scene of sceneList) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields a beat for ${input}`)
      for (const beat of beats) {
        const n = sentenceCount(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('edge scenes exist and their example inputs are problem examples', () => {
  const requirementIds = stage('requirements').scenes.map(s => s.id)
  for (const id of ['edge-first-press', 'edge-tie', 'edge-single-key']) {
    assert.ok(requirementIds.includes(id), `${id} is a requirement scene`)
    assert.ok(edgeExamples[id], `${id} has an example input`)
    assert.ok(examples.some(e => e.input === edgeExamples[id]))
  }
})

test('edge examples actually show their edge', () => {
  const first = runOf(edgeExamples['edge-first-press'])
  assert.equal(first.result, 'z')
  assert.equal(first.durations[0], Math.max(...first.durations))
  const tie = runOf(edgeExamples['edge-tie'])
  assert.equal(tie.durations[0], tie.durations[1])
  assert.equal(tie.result, 'x')
  assert.equal(runOf(edgeExamples['edge-single-key']).frames.filter(f => f.phase === 'compare').length, 0)
})

test('implementation beats filter the matching trace phase', () => {
  const run = runOf(examples[0].input)
  const phaseOf = { 'impl-start': 'start', 'impl-compare': 'compare', 'impl-update': 'update', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const frames = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, `${id} has one beat per ${phase} frame`)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
})

test('single-press input gives a comparison fallback beat', () => {
  const run = runOf(examples[3].input)
  const beats = getLearningSteps({ scene: { id: 'impl-compare', title: 'Compare' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, null)
})
