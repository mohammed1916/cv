import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ word: 'leetcode', ch: 'e' })

test('every requirement edge case has its own scene', () => {
  const edges = guide.stages.find(stage => stage.id === 'requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edges.length >= 8)
  assert.equal(new Set(edges.map(scene => scene.id)).size, edges.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  const edges = guide.stages.find(stage => stage.id === 'requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields narrated beats', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('implementation beats come from frames of the matching phase', () => {
  for (const phase of ['start', 'swap', 'done']) {
    const frames = current.frames.filter(frame => frame.phase === phase)
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.equal(beats.length, frames.length, phase)
    assert.ok(beats.every((beat, i) => beat.step === frames[i]), phase)
  }
})

test('the swap scene falls back to one beat when the letter is absent', () => {
  const absent = run(edgeExamples.absent)
  const beats = getLearningSteps({ scene: { id: 'swap', title: 'Swap' }, run: absent })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('authored examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.boundaryFirst).result, 'table')
  assert.equal(buildTrace(edgeExamples.absent).result, 'example')
  assert.equal(buildTrace(edgeExamples.boundaryLast).result, 'enots')
  assert.equal(buildTrace(edgeExamples.singleChar).result, 'q')
  assert.equal(buildTrace(edgeExamples.oddMiddle).result, 'cbade')
  assert.equal(buildTrace(edgeExamples.laterCopies).result, 'eletcode')
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
