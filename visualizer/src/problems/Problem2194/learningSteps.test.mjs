import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = text => ({ input: parseInput(text), ...buildTrace(parseInput(text)) })
const cells = text => buildTrace(parseInput(text)).result

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.includes('rule-column-major'))
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run('A1:B2') })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('the intuition, alternatives and selection scenes each yield a beat', () => {
  for (const id of ['intuition', 'alternatives', 'selection']) {
    assert.ok(stage(id).scenes.length >= 1, id)
    for (const scene of stage(id).scenes) {
      assert.ok(getLearningSteps({ scene, run: null }).length >= 1, scene.id)
    }
  }
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
})

test('edge examples produce the expected cells through buildTrace', () => {
  assert.deepEqual(cells(edgeExamples.single), ['D4'])
  assert.deepEqual(cells(edgeExamples.row), ['B3', 'C3', 'D3'])
  assert.deepEqual(cells(edgeExamples.column), ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9'])
  assert.deepEqual(cells(edgeExamples.fullWidth), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2', 'E1', 'E2', 'F1', 'F2'])
  assert.deepEqual(cells(edgeExamples.lastRow), ['C9', 'D9'])
  assert.deepEqual(cells(edgeExamples.block), ['A1', 'A2', 'B1', 'B2'])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('A1:B2')
  const expected = { 'trace-corners': 'corners', 'trace-walk': 'walk', 'trace-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const walk = getLearningSteps({ scene: { id: 'trace-walk', title: 'Walk' }, run: current })
  assert.equal(walk.length, 4)
})

test('implementation scenes fall back to a text beat without a run', () => {
  const beats = getLearningSteps({ scene: { id: 'trace-walk', title: 'Walk' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
