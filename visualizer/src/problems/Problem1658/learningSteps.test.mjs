import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(parseInput(JSON.stringify(input))) })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

const current = run({ nums: [4, 7, 1, 2, 6], x: 9 })

test('stages appear in the brief order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = scenes.filter(scene => scene.source !== 'algorithm-trace').map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  for (const id of ['edge-single-value', 'edge-remove-all', 'edge-exceeds-total', 'edge-no-block']) assert.ok(requirements.includes(id), id)
})

test('every scene yields narrated beats of two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, `${scene.id}: ${beat.narration}`)
  }
})

test('the walkthrough source yields one beat per trace frame', () => {
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough' }, run: current })
  assert.equal(beats.length, current.frames.length)
})

test('implementation beats filter the matching trace frames', () => {
  const phases = { 'impl-start': 'start', 'impl-window': 'window', 'impl-shrink': 'shrink', 'impl-record': 'record', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    for (const beat of beats) if (beat.step) assert.equal(beat.step.phase, phase, id)
  }
  const windows = getLearningSteps({ scene: { id: 'impl-window', title: 'Grow' }, run: current })
  assert.equal(windows.filter(b => b.step).length, current.frames.filter(f => f.phase === 'window').length)
})

test('the edge example inputs produce the answers their scenes describe', () => {
  assert.equal(run(edgeExamples.singleValue).result, 1)
  assert.equal(run(edgeExamples.removeAll).result, 5)
  assert.equal(run(edgeExamples.exceedsTotal).result, -1)
  assert.equal(run(edgeExamples.noBlock).result, -1)
})

test('the edge scenes react to their example inputs', () => {
  const exceeds = getLearningSteps({ scene: { id: 'edge-exceeds-total', title: 'x above total' }, run: run(edgeExamples.exceedsTotal) })
  assert.equal(exceeds.length, 1)
  const noBlock = getLearningSteps({ scene: { id: 'expected-order', title: 'Answer' }, run: run(edgeExamples.noBlock) })
  assert.match(noBlock[0].narration, /-1/)
})
