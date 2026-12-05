import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const stage = id => guide.stages.find(item => item.id === id)
const run = input => ({ input, ...buildTrace(input) })

test('the guided stages follow the required scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes[0].id, 'beauty-rule')
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 7)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case in the requirements stage has its own scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.equal(new Set(ids).size, 8)
})

test('the storyGuide keeps its legacy keys', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) assert.ok(key in legacy, key)
})

test('every non-trace scene yields narrated beats', () => {
  const current = run(edgeExamples.spread)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(edgeExamples.spread)
  const byScene = { 'sort-gardens': 'setup', 'complete-largest': 'count', 'search-minimum': 'search', 'probe-minimum': 'probe', 'record-candidate': 'candidate', 'all-complete': 'all', 'return-best': 'done' }
  for (const [id, phase] of Object.entries(byScene)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step === undefined || beat.step.phase === phase), id)
  }
})

test('implementation beats narrate in two or more sentences', () => {
  const current = run(edgeExamples.spread)
  const beats = getLearningSteps({ scene: { id: 'probe-minimum', title: 'Probe' }, run: current })
  assert.ok(beats.length >= 1)
  for (const beat of beats) assert.ok(beat.narration.split(/[.!?]\s/).filter(Boolean).length >= 2, beat.narration)
})

test('each edge example is authored and gives the answer its scene describes', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(buildTrace(edgeExamples.single).result, 10)
  assert.equal(buildTrace(edgeExamples.allFull).result, 6)
  assert.equal(buildTrace(edgeExamples.tightBudget).result, 5)
  assert.equal(buildTrace(edgeExamples.strongPartial).result, 31)
  assert.equal(buildTrace(edgeExamples.tie).result, 7)
  assert.equal(buildTrace(edgeExamples.spread).result, 24)
})

test('the strong-partial example leaves a garden incomplete on purpose', () => {
  const { frames } = buildTrace(edgeExamples.strongPartial)
  assert.ok(frames.some(frame => frame.phase === 'candidate' && frame.complete === 1 && frame.value > frame.complete * edgeExamples.strongPartial.full))
})
