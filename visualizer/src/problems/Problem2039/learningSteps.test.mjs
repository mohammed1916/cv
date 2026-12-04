import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = input => ({ input, ...buildTrace(input) })
const current = run(edgeExamples.boundary)

test('every requirement scene yields at least one narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('there is one rule scene and eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.length, 9)
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('edge examples give the expected first idle seconds', () => {
  const expected = { boundary: 11, largePatience: 3, nearbyImpatient: 5, twoServers: 4, longChain: 15, star: 4 }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [name, answer] of Object.entries(expected)) assert.equal(buildTrace(edgeExamples[name]).result, answer, name)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  for (const phase of ['start', 'server', 'last', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), phase)
  }
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'server', title: 'Server' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
