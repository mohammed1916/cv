import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, componentMinimum, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const stage = id => guide.stages.find(item => item.id === id)

test('requirements stage has one rule scene and one scene per edge case', () => {
  const requirements = stage('requirements').scenes
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(scene => scene.id.startsWith('edge-')).length, 8)
})

test('stage counts match the guided tutorial contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields narrated beats', () => {
  const current = run(edgeExamples.cycle)
  for (const scene of scenes) {
    if (['implementation', 'walkthrough'].includes(scene.id) || stage('implementation').scenes.some(item => item.id === scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw beats from the matching trace frames', () => {
  const current = run(edgeExamples.cycle)
  const expected = {
    'build-adjacency': ['start'], 'visit-city': ['pop'], 'mark-city': ['edge'], 'examine-road': ['edge'], 'return-answer': ['done'],
  }
  for (const [id, phases] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && phases.includes(beat.step.phase)), id)
  }
  const roads = getLearningSteps({ scene: { id: 'examine-road', title: 'x' }, run: current })
  assert.ok(roads.every(beat => beat.step.message.startsWith('Road')))
  const marks = getLearningSteps({ scene: { id: 'mark-city', title: 'x' }, run: current })
  assert.ok(marks.every(beat => beat.step.message.startsWith('City')))
})

test('edgeExamples holds six authored inputs', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
})

test('edge examples produce the answers the scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.twoCities).result, 5)
  assert.equal(buildTrace(edgeExamples.deadEnd).result, 2)
  assert.equal(buildTrace(edgeExamples.otherComponent).result, 5)
  assert.equal(buildTrace(edgeExamples.cycle).result, 3)
  assert.equal(buildTrace(edgeExamples.equalDistances).result, 4)
  assert.equal(buildTrace(edgeExamples.maxDistance).result, 9999)
  for (const graph of Object.values(edgeExamples)) assert.equal(componentMinimum(graph), buildTrace(graph).result)
})
