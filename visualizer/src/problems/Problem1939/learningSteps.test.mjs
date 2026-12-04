import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { phases } from './algorithm.js'
import { edgeExamples, exampleRun, getLearningSteps } from './learningSteps.js'

const raw = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guide = raw.guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const EDGE_IDS = ['edge-exact-day', 'edge-one-second-over', 'edge-no-requests']

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, raw.edgeCases.length)
  for (const id of EDGE_IDS) assert.ok(ids.includes(id), id)
  assert.ok(ids.length >= 8)
})

test('every non-trace scene yields a titled beat of 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: exampleRun(edgeExamples.mixed) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('each requirement edge scene yields a beat that states its example answer', () => {
  const cases = [
    ['edge-exact-day', edgeExamples.exactDay, [1], 'qualifies'],
    ['edge-one-second-over', edgeExamples.oneSecondOver, [], 'does not qualify'],
    ['edge-no-requests', edgeExamples.noRequests, [], 'empty list'],
  ]
  for (const [id, rows, expected, phrase] of cases) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: exampleRun(rows) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.includes(phrase), id)
    assert.deepEqual(exampleRun(rows).result, expected, id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const run = exampleRun(edgeExamples.mixed)
  const implementation = stage('implementation').scenes.map(s => s.id)
  assert.deepEqual(implementation, phases.map(p => p.id))
  for (const id of implementation) {
    const expected = run.frames.filter(frame => frame.phase === id)
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, id)
    })
  }
})

test('authored examples produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.deepEqual(exampleRun(edgeExamples.mixed).result, [1, 3])
  assert.deepEqual(exampleRun(edgeExamples.exactDay).result, [1])
  assert.deepEqual(exampleRun(edgeExamples.oneSecondOver).result, [])
  assert.deepEqual(exampleRun(edgeExamples.noRequests).result, [])
})
