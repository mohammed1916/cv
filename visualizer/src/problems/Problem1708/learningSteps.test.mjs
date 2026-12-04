import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples, edgeMatches } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const runOf = text => buildTrace(parseInput(text))
const sample = runOf('{"nums":[3,8,1,6,5],"k":3}')
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('stage counts match the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 3)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields a beat with 2 to 4 sentences of narration', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) {
      assert.ok(beat.narration.trim().length > 0, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('every requirement scene has a unique id and edge scenes exist', () => {
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
  const edgeIds = stage('requirements').scenes.map(s => s.id).filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 4)
  for (const id of edgeIds) assert.ok(edgeExamples.some(e => e.id === id), `no example for ${id}`)
})

test('authored edge examples are distinct, limited, and demonstrate their scene', () => {
  assert.ok(edgeExamples.length <= 6)
  assert.equal(new Set(edgeExamples.map(e => e.input)).size, edgeExamples.length)
  assert.equal(new Set(edgeExamples.map(e => e.label)).size, edgeExamples.length)
  for (const example of edgeExamples.filter(e => e.id.startsWith('edge-'))) {
    assert.ok(edgeMatches(example.id, runOf(example.input)), example.id)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const expected = { 'build-start': 'start', 'build-compare': 'compare', 'build-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample }).filter(b => b.step)
    assert.ok(beats.length > 0, id)
    for (const beat of beats) assert.equal(beat.step.phase, phase, id)
  }
  const compareBeats = getLearningSteps({ scene: { id: 'build-compare', title: 'x' }, run: sample }).filter(b => b.step)
  assert.equal(compareBeats.length, sample.frames.filter(f => f.phase === 'compare').length)
})

test('whole-array input has no compare frames but still yields a beat', () => {
  const run = runOf('{"nums":[4,10,2],"k":3}')
  const beats = getLearningSteps({ scene: { id: 'build-compare', title: 'x' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('implementation scenes yield nothing without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'build-start', title: 'x' }, run: null }), [])
})
