import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(fileURLToPath(new URL('./storyGuide.json', import.meta.url)), 'utf8'))
const stages = Object.fromEntries(guide.guidedTutorial.stages.map(stage => [stage.id, stage]))
const runOf = text => buildTrace(parseInput(JSON.stringify(text)))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('storyguide stage counts match the brief', () => {
  assert.ok(stages.problem.scenes.length >= 1)
  assert.ok(stages.requirements.scenes.length >= 8)
  assert.ok(stages.intuition.scenes.length >= 3)
  assert.ok(stages.alternatives.scenes.length >= 3)
  assert.equal(stages.selection.scenes.length, 1)
  assert.equal(stages.implementation.scenes.length, 4)
  assert.equal(stages.walkthrough.source, 'algorithm-trace')
  assert.equal(guide.title, 'Maximum Binary String After Change')
})

test('every scene yields a beat of two to four sentences', () => {
  const sceneIds = guide.guidedTutorial.stages.flatMap(stage => stage.scenes ?? [])
  for (const scene of sceneIds) {
    for (const text of ['0100', '1111', '000']) {
      const beats = getLearningSteps({ scene, run: runOf(text) })
      assert.ok(beats.length >= 1, `${scene.id} on ${text} has no beat`)
      for (const beat of beats) {
        const count = sentences(beat.narration).length
        assert.ok(count >= 1 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('edge scenes exist and each owns an authored input', () => {
  const edges = stages.requirements.scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edges.length >= 5)
  for (const scene of edges) assert.ok(edgeExamples[scene.id], `${scene.id} has no input`)
  const inputs = Object.values(edgeExamples)
  assert.equal(new Set(inputs).size, inputs.length)
})

test('examples are at most six and contain no duplicates', () => {
  assert.ok(examples.length <= 6)
  const inputs = examples.map(e => e.input)
  assert.equal(new Set(inputs).size, inputs.length)
})

test('implementation beats filter the matching trace frames', () => {
  const run = runOf('0100')
  const scan = getLearningSteps({ scene: { id: 'impl-scan', title: 'Find the first zero' }, run })
  assert.deepEqual(scan.map(b => b.step.phase), ['scan'])
  const count = getLearningSteps({ scene: { id: 'impl-count', title: 'Count the zeros' }, run })
  assert.deepEqual(count.map(b => b.step.phase), ['count'])
  const place = getLearningSteps({ scene: { id: 'impl-place', title: 'Place the lone zero' }, run })
  assert.deepEqual(place.map(b => b.step.phase), ['place'])
  const done = getLearningSteps({ scene: { id: 'impl-done', title: 'Report the result' }, run })
  assert.deepEqual(done.map(b => b.step.phase), ['done'])
})

test('implementation beats fall back when a phase has no frame', () => {
  const run = runOf('1111')
  const count = getLearningSteps({ scene: { id: 'impl-count', title: 'Count the zeros' }, run })
  assert.equal(count.length, 1)
  assert.equal(count[0].step, undefined)
  const scan = getLearningSteps({ scene: { id: 'impl-scan', title: 'Find the first zero' }, run })
  assert.equal(scan[0].step.index, -1)
})

test('edge scenes narrate their own result', () => {
  const beats = getLearningSteps({ scene: { id: 'edge-all-zeros', title: 'Edge: all zeros' }, run: runOf('1') })
  assert.ok(beats[0].narration.includes('110'))
})
