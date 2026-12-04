import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, examples, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_INPUTS, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = input => ({ input, ...buildTrace(input) })
const current = run({ matrix: [[2, 7], [4, 1]], k: 3 })
const sentences = text => text.split(/[.!?](?=\s|$)/).filter(part => part.trim()).length

test('the requirements stage has one scene per edge case, each with its own beat', () => {
  const scenes = stage('requirements').scenes
  assert.ok(scenes.length >= 8)
  assert.equal(new Set(scenes.map(scene => scene.id)).size, scenes.length)
  for (const scene of scenes) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('stage sizes match the story contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every narrated scene has 2 to 4 sentences per beat', () => {
  for (const id of ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation']) {
    for (const scene of stage(id).scenes) {
      for (const beat of getLearningSteps({ scene, run: current })) {
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
      }
    }
  }
})

test('implementation beats come from the trace frames of the matching phase', () => {
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    const frames = current.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, frames.length, scene.id)
    beats.forEach((beat, index) => assert.equal(beat.step, frames[index]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'prefix', title: 'Prefix' }, run: current }).length, 4)
})

test('edge examples are at most six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge scenes describe the answers their examples produce', () => {
  const expected = {
    'edge-single-coordinate': 9,
    'edge-single-row': 5,
    'edge-single-column': 6,
    'edge-repeated-zeros': 0,
    'edge-smallest-coordinate': 0,
    'edge-k-one': 6,
    'edge-ties': 1,
    'edge-last-rank': 1,
  }
  for (const [id, answer] of Object.entries(expected)
  ) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.equal(buildTrace(parseInput(JSON.stringify(EDGE_INPUTS[id]))).result, answer, id)
    assert.ok(beat.narration.includes(`The answer is ${answer}.`), id)
  }
})

test('the authored list examples produce the answers stated in their labels', () => {
  const answers = examples.map(example => buildTrace(parseInput(example.input)).result)
  assert.deepEqual(answers, [9, 5, 6, 2, 0, 1])
})
