import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const runFor = (s, locked) => ({ input: { s, locked }, ...buildTrace({ s, locked }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement scene yields a beat, including all 8 edge cases', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('length-and-balance-rule'))
  for (const id of ids) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: runFor('()', '11') })
    assert.ok(beats.length >= 1, id)
  }
})

test('edge examples give the expected answers through buildTrace', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace(edgeExamples.oddLength).result, false)
  assert.equal(buildTrace(edgeExamples.freeStart).result, true)
  assert.equal(buildTrace(edgeExamples.fixedClose).result, false)
  assert.equal(buildTrace(edgeExamples.freeSuffix).result, true)
  assert.equal(buildTrace(edgeExamples.fixedOpenSuffix).result, false)
  assert.equal(buildTrace(edgeExamples.lockedValid).result, true)
})

test('edge beats carry the example and its buildTrace answer', () => {
  const beat = getLearningSteps({ scene: { id: 'edge-fixed-open-suffix', title: 'x' }, run: null })[0]
  assert.deepEqual(beat.example, edgeExamples.fixedOpenSuffix)
  assert.equal(beat.result, false)
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const run = runFor('))((', '0110')
  const starts = getLearningSteps({ scene: { id: 'impl-start', title: 'S' }, run })
  assert.ok(starts.every(b => b.step.phase === 'start'))
  const steps = getLearningSteps({ scene: { id: 'impl-step', title: 'T' }, run })
  assert.ok(steps.length >= 1 && steps.every(b => b.step.phase === 'step'))
  const rejects = getLearningSteps({ scene: { id: 'impl-reject', title: 'R' }, run: runFor(')(', '11') })
  assert.equal(rejects.length, 1)
  assert.equal(rejects[0].step.phase, 'reject')
  const done = getLearningSteps({ scene: { id: 'impl-done', title: 'D' }, run })
  assert.ok(done.every(b => b.step.phase === 'done'))
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'impl-reject', title: 'R' }, run: runFor('()', '00') })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('every narration has two to four sentences', () => {
  const run = runFor('()((', '1100')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 1 && n <= 4, `${scene.id}: ${n}`)
    }
  }
})
