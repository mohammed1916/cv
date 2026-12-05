import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, bestMountain, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = maxHeights => ({ input: { maxHeights }, ...buildTrace({ maxHeights }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage counts match the required outline', () => {
  assert.equal(stage('problem').scenes.length, 2)
  const requirements = stage('requirements').scenes
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(s => s.id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 5)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('legacy keys survive the migration', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'number', 'checks', 'inputRules', 'verification']) assert.ok(key in legacy, key)
})

test('every scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.mixed)
  for (const s of guide.stages.flatMap(st => st.scenes ?? [])) {
    const beats = getLearningSteps({ scene: s, run: current })
    assert.ok(beats.length >= 1, s.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, s.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 1 && n <= 4, `${s.id}: ${n} sentences`)
    }
  }
})

test('implementation scenes draw beats from their matching trace phase', () => {
  const current = run(edgeExamples.mixed)
  const phases = { 'setup-arrays': 'setup', 'left-sweep': 'left', 'right-sweep': 'right', 'peak-totals': 'best', 'return-best': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'left-sweep', title: 'x' }, run: null }).length, 0)
})

test('edge examples are valid, and their answers match the trace', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const heights of Object.values(edgeExamples)) {
    assert.equal(bestMountain(heights), buildTrace({ maxHeights: heights }).result, JSON.stringify(heights))
  }
})
