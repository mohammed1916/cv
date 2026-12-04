import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = n => ({ input: n, ...buildTrace(n) })
const stage = id => guide.stages.find(s => s.id === id)

test('every scene in the guide yields at least one narrated beat', () => {
  const current = run(7)
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('narration beats are two to four sentences', () => {
  const current = run(7)
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/(?<=\.)\s+/).filter(Boolean)
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id}: ${sentences.length} sentences`)
    }
  }
})

test('edge scenes exist in the requirements stage and yield beats', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  const edges = ['edge-single', 'edge-two', 'edge-even']
  for (const id of edges) {
    assert.ok(requirements.includes(id), id)
    assert.ok(getLearningSteps({ scene: { id, title: id }, run: run(7) }).length >= 1, id)
  }
  assert.ok(requirements.length >= 8)
})

test('edge example inputs produce the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.two).result, 1)
  assert.equal(buildTrace(edgeExamples.even).result, 4)
})

test('implementation scenes draw beats only from the matching trace phase', () => {
  const current = run(6)
  const phases = { 'impl-start': 'start', 'impl-pair': 'pair', 'impl-add': 'add', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
    const expected = current.frames.filter(frame => frame.phase === phase).length
    assert.equal(beats.length, expected, id)
  }
})

test('implementation scenes cover every trace phase exactly once in guide order', () => {
  const ids = stage('implementation').scenes.map(scene => scene.id)
  assert.deepEqual(ids, ['impl-start', 'impl-pair', 'impl-add', 'impl-done'])
})

test('the guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
