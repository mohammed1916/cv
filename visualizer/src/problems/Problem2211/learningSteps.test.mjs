import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, summarize } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = road => ({ input: { road }, ...buildTrace(parseInput(road)) })

test('guide has the required stages and scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes.filter(s => s.id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of ['edge-single-car', 'edge-stationary-only', 'edge-leading-left', 'edge-trailing-right', 'edge-stationary-barrier', 'edge-meeting-cars', 'edge-empty', 'edge-cap']) assert.ok(ids.includes(id), id)
})

test('authored examples are six distinct, valid roads', () => {
  const values = Object.values(edgeExamples)
  assert.equal(values.length, 6)
  assert.equal(new Set(values).size, 6)
  for (const road of values) assert.doesNotThrow(() => parseInput(road))
})

test('edge examples give the answers their scenes describe', () => {
  assert.equal(buildTrace(parseInput(edgeExamples.single)).result, 0)
  assert.equal(buildTrace(parseInput(edgeExamples.stationaryOnly)).result, 0)
  assert.equal(buildTrace(parseInput(edgeExamples.outward)).result, 0)
  assert.equal(buildTrace(parseInput(edgeExamples.sameDirection)).result, 0)
  assert.equal(buildTrace(parseInput(edgeExamples.barrier)).result, 2)
  assert.equal(buildTrace(parseInput(edgeExamples.meeting)).result, 3)
  assert.equal(summarize(edgeExamples.barrier).collisions, 2)
})

test('every non-trace scene yields narrated beats', () => {
  const current = run('RLRSLL')
  for (const scene of [...stage('problem').scenes, ...stage('requirements').scenes, ...stage('intuition').scenes, ...stage('alternatives').scenes, ...stage('selection').scenes]) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run('RLRSLL')
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    const phase = scene.phase
    for (const beat of beats) if (beat.step) assert.equal(beat.step.phase, phase, scene.id)
  }
  const collide = getLearningSteps({ scene: { id: 'collide', title: 'Count' }, run: current })
  assert.equal(collide.length, 6)
  assert.equal(collide.at(-1).step.ans, 5)
})

test('implementation scenes without trace frames fall back to one text beat', () => {
  const beats = getLearningSteps({ scene: { id: 'leave-left', title: 'Leave' }, run: run('LLRR') })
  assert.ok(beats.length >= 1)
  assert.ok(beats.every(beat => beat.narration))
  assert.equal(getLearningSteps({ scene: { id: 'collide', title: 'Count' }, run: null }).length, 0)
})
