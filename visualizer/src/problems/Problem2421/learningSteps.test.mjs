import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = example => ({ input: example, ...buildTrace(example) })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('stage scene counts follow the guided format', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('intuition').scenes.length >= 3, true)
  assert.equal(stage('alternatives').scenes.length >= 3, true)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-single-node', 'edge-two-equal', 'edge-reverse-once', 'edge-larger-blocks', 'edge-equal-middle', 'edge-zero-values', 'edge-distinct-values']) {
    assert.ok(ids.includes(id), id)
  }
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('there are six authored example inputs that are valid trees', () => {
  const examples = Object.values(edgeExamples)
  assert.equal(examples.length, 6)
  for (const example of examples) {
    assert.equal(example.edges.length, example.vals.length - 1)
    assert.ok(example.vals.every(v => Number.isInteger(v) && v >= 0 && v <= 5))
  }
})

test('every non-execution scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.zeroStar)
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(edgeExamples.zeroStar)
  const byPhase = { 'impl-setup': 'setup', 'impl-join': 'join', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(byPhase)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
})

test('authored edge examples produce the answers their scenes state', () => {
  const answer = example => buildTrace(example).result
  assert.equal(answer(edgeExamples.single), 1)
  assert.equal(answer(edgeExamples.twoEqual), 3)
  assert.equal(answer(edgeExamples.blocked), 3)
  assert.equal(answer(edgeExamples.equalMiddle), 6)
  assert.equal(answer(edgeExamples.zeroStar), 7)
  assert.equal(answer(edgeExamples.distinct), 3)
})
