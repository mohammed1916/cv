import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples, answerFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stage = id => guide.guidedTutorial.stages.find(s => s.id === id)
const requirementScenes = stage('requirements').scenes.filter(s => s.id.startsWith('edge-'))
const implementationScenes = stage('implementation').scenes

const exampleRun = input => buildTrace(parseInput(JSON.stringify(input)))

test('the story guide has the required stage sizes', () => {
  assert.ok(requirementScenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge scene yields a beat with narration', () => {
  for (const scene of requirementScenes) {
    const beats = getLearningSteps({ scene, run: null })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    assert.ok(beats[0].narration.length > 0, `${scene.id} has empty narration`)
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const run = exampleRun(edgeExamples.ties.input)
  for (const scene of implementationScenes) {
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, `${scene.id} beat count`)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
})

test('authored examples are at most six and produce the answers the scenes describe', () => {
  const entries = Object.entries(edgeExamples)
  assert.ok(entries.length <= 6)
  for (const [name, { input, expected }] of entries) {
    assert.deepEqual(answerFor(input), expected, `${name} answer`)
    const sceneId = { boundary: 'edge-boundary', ties: 'edge-ties', noFit: 'edge-no-fit', zeroCapacity: 'edge-zero-capacity', allFit: 'edge-all-fit', singleRow: 'edge-single-row' }[name]
    const [beat] = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: null })
    assert.ok(beat.narration.includes(String(expected[0][1])), `${sceneId} narration names ${expected[0][1]}`)
  }
})

test('inputs the scenes call out of domain are rejected', () => {
  assert.throws(() => parseInput(JSON.stringify({ schools: [[1, 5]], exam: [[90, 2], [90, 3]] })))
  assert.throws(() => parseInput(JSON.stringify({ schools: [[1, 5]], exam: [] })))
})
