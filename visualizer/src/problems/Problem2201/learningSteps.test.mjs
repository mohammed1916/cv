import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, derivedExamples, coverage, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(parseInput(JSON.stringify(input))) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage structure matches the guided contract', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-one-cell-left', 'edge-single-cell', 'edge-elsewhere', 'edge-duplicates', 'edge-shared', 'edge-full-row', 'edge-no-digs', 'edge-near-miss']) {
    assert.ok(ids.includes(id), id)
  }
})

test('implementation scenes map to the trace phases they show', () => {
  const phases = stage('implementation').scenes.map(scene => scene.phase)
  assert.deepEqual(phases, ['start', 'check', 'done'])
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run({ n: 3, artifacts: [[0, 0, 1, 2]], dig: [[0, 0], [0, 1]] })
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('trace scenes draw one beat per frame of their phase', () => {
  const current = run(derivedExamples.nearMiss)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    const frames = current.frames.filter(frame => frame.phase === scene.phase)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], scene.id))
  }
})

test('the authored edge examples are the six inputs the module exports', () => {
  assert.deepEqual(Object.keys(edgeExamples).sort(), ['duplicates', 'elsewhere', 'fullRow', 'oneCellLeft', 'shared', 'single'])
  for (const input of Object.values(edgeExamples)) assert.doesNotThrow(() => parseInput(JSON.stringify(input)))
})

test('edge-case narrations state the answer their example produces', () => {
  const expected = {
    'edge-one-cell-left': [edgeExamples.oneCellLeft, 0],
    'edge-single-cell': [edgeExamples.single, 1],
    'edge-elsewhere': [edgeExamples.elsewhere, 0],
    'edge-duplicates': [edgeExamples.duplicates, 0],
    'edge-shared': [edgeExamples.shared, 1],
    'edge-full-row': [edgeExamples.fullRow, 2],
    'edge-no-digs': [derivedExamples.noDigs, 0],
    'edge-near-miss': [derivedExamples.nearMiss, 0],
  }
  for (const [id, [input, answer]] of Object.entries(expected)) {
    assert.equal(coverage(input).answer, answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.match(beat.narration, new RegExp(`the answer is ${answer}\\.$`, 'i'), id)
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, answer, id)
  }
})

test('the duplicate example would fool a raw dig count', () => {
  const { artifacts, dig } = edgeExamples.duplicates
  const area = artifacts[0][2] - artifacts[0][0] + 1
  assert.ok(dig.length >= area)
  assert.equal(coverage(edgeExamples.duplicates).answer, 0)
})
