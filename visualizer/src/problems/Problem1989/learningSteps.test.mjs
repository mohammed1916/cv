import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/[.!?]+(?:\s|$)/).filter(part => part.trim()).length

const EDGE_SCENES = ['edge-no-tagger', 'edge-no-runner', 'edge-single-person', 'edge-earlier-unreachable',
  'edge-exact-reach', 'edge-shared-runner', 'edge-one-catch-each', 'edge-tight-distance']

test('stage counts match the guided-learning contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('examples stay within the authored-input limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every requirement edge case has its own scene that yields a beat', () => {
  const requirementIds = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(new Set(requirementIds).size, requirementIds.length)
  for (const id of EDGE_SCENES) {
    assert.ok(requirementIds.includes(id), id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
    assert.match(beats[0].narration, /The trace returns \d+\./, id)
  }
})

test('implementation scenes take their beats from frames with the matching phase', () => {
  const current = run({ team: [0, 0, 1, 0, 1, 1], dist: 1 })
  const implementation = stage('implementation').scenes
  for (const scene of implementation) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, scene.id, scene.id)
    }
    const matching = current.frames.filter(frame => frame.phase === scene.id)
    if (matching.length) assert.equal(beats.length, matching.length, scene.id)
  }
  const catches = getLearningSteps({ scene: { id: 'catch', title: 'Catch' }, run: current })
  assert.ok(catches.every(beat => beat.step.phase === 'catch'))
  assert.equal(catches.length, current.frames.filter(frame => frame.phase === 'catch').length)
})

test('example inputs produce the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.noTagger).result, 0)
  assert.equal(buildTrace(edgeExamples.noRunner).result, 0)
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.earlierUnreachable).result, 2)
  assert.equal(buildTrace(edgeExamples.tightReach).result, 2)
  assert.equal(buildTrace(edgeExamples.sharedRunner).result, 1)
})

test('edge narration states the answer the trace returns', () => {
  for (const id of EDGE_SCENES) {
    const beat = getLearningSteps({ scene: { id, title: id }, run: null })[0]
    const key = {
      'edge-no-tagger': 'noTagger', 'edge-no-runner': 'noRunner', 'edge-single-person': 'single',
      'edge-earlier-unreachable': 'earlierUnreachable', 'edge-exact-reach': 'tightReach',
      'edge-shared-runner': 'sharedRunner', 'edge-one-catch-each': 'sharedRunner', 'edge-tight-distance': 'tightReach',
    }[id]
    assert.ok(beat.narration.endsWith(`The trace returns ${buildTrace(edgeExamples[key]).result}.`), id)
  }
})

test('every beat narrates in two to four sentences', () => {
  const current = run({ team: [1, 0, 0, 1, 0], dist: 2 })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})
