import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, rootOf, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = rows => ({ input: { rows }, ...buildTrace({ rows }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('the guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('legacy storyGuide keys are kept', () => {
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) assert.ok(key in legacy, key)
  assert.equal(legacy.number, '2196')
})

test('every edge case has its own scene in the requirements stage', () => {
  const edgeScenes = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 8)
  assert.equal(new Set(edgeScenes.map(scene => scene.id)).size, 8)
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run(edgeExamples.mixed)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || stage('implementation').scenes.includes(scene)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run(edgeExamples.mixed)
  const expected = { 'attach-links': 'attach', 'find-root': 'root', 'return-tree': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
    assert.ok(beats.every(beat => sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'attach-links', title: 'Attach' }, run: null }).length, 0)
})

test('authored examples are valid inputs with the expected roots', () => {
  const roots = { single: 4, leftChain: 6, rightChain: 3, bothChildren: 9, rootLate: 14, mixed: 10 }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [name, rows] of Object.entries(edgeExamples)) {
    assert.deepEqual(parseInput(JSON.stringify(rows)).rows, rows, name)
    assert.equal(rootOf(rows), roots[name], name)
    assert.equal(buildTrace({ rows }).result.root, roots[name], name)
  }
})

test('the empty input is rejected by the parser', () => {
  assert.throws(() => parseInput('[]'))
})
