import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, answerOf, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = ({ dist, speed }) => ({ input: { dist, speed }, ...buildTrace(parseInput(JSON.stringify({ dist, speed }))) })
const sentences = text => text.split(/[.!?](?=\s|$)/).filter(part => part.trim()).length

test('every requirement edge scene yields one narrated beat', () => {
  const edges = stage('requirements').scenes
  assert.ok(edges.length >= 8)
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: null })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].title && beats[0].narration, scene.id)
  }
})

test('every beat is two to four sentences', () => {
  const current = run(edgeExamples.mixed)
  for (const scene of [...stage('problem').scenes, ...stage('requirements').scenes, ...stage('intuition').scenes, ...stage('alternatives').scenes, ...stage('selection').scenes]) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes take their beats from the matching trace phase', () => {
  const current = run(edgeExamples.mixed)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.step.phase === scene.id), scene.id)
  }
  const frames = current.frames.filter(frame => frame.phase === 'shoot')
  assert.equal(getLearningSteps({ scene: { id: 'shoot', title: 'Shoot' }, run: current }).length, frames.length)
})

test('the walkthrough scene reads the algorithm trace', () => {
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('edge examples produce the answers their scenes describe', () => {
  assert.equal(answerOf(edgeExamples.tie.dist, edgeExamples.tie.speed), 1)
  assert.equal(answerOf(edgeExamples.exactLoss.dist, edgeExamples.exactLoss.speed), 2)
  assert.equal(answerOf(edgeExamples.single.dist, edgeExamples.single.speed), 1)
  assert.equal(answerOf(edgeExamples.mixed.dist, edgeExamples.mixed.speed), 3)
  assert.equal(answerOf(edgeExamples.unsorted.dist, edgeExamples.unsorted.speed), 3)
  assert.equal(answerOf(edgeExamples.maxSize.dist, edgeExamples.maxSize.speed), 8)
  for (const example of Object.values(edgeExamples)) {
    assert.equal(run(example).result, answerOf(example.dist, example.speed))
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
