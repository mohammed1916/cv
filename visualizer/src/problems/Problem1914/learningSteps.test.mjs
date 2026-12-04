import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeRun, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const copy = g => g.map(r => [...r])
const runFor = ({ grid, k }) => ({ input: { grid: copy(grid), k }, ...buildTrace({ grid, k }) })
const sample = runFor(edgeExamples.nested)

test('guided tutorial has the required stage shape', () => {
  assert.ok(stage('problem').scenes.length === 2)
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('edgeExamples has at most six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every requirement edge scene yields a beat', () => {
  for (const scene of stage('requirements').scenes) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: null })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration, scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  for (const id of ['layer', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    const frames = sample.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'layer', title: 'layer' }, run: sample }).length, 2)
})

test('every narration is two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: sample })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count}`)
    }
  }
})

test('edge examples produce the answers the scenes describe', () => {
  assert.deepEqual(edgeRun('smallRing').result, [[3, 5], [7, 9]])
  assert.deepEqual(edgeRun('wideZero').result, edgeExamples.wideZero.grid)
  assert.deepEqual(edgeRun('wideFullTurn').result, edgeExamples.wideFullTurn.grid)
  assert.deepEqual(edgeRun('wideLarge').result, buildTrace({ grid: edgeExamples.wideLarge.grid, k: 2 }).result)
  assert.deepEqual(edgeRun('equal').result, edgeExamples.equal.grid)
  assert.notDeepEqual(edgeRun('nested').result, edgeExamples.nested.grid)
  assert.equal(edgeRun('nested').frames.filter(f => f.phase === 'layer').length, 2)
})

test('the odd-sized edge scene rejects its input', () => {
  assert.throws(() => parseInput('{"grid":[[1,2,3],[4,5,6],[7,8,9]],"k":1}'))
  const beats = getLearningSteps({ scene: { id: 'edge-odd-size-rejected', title: 'Odd' }, run: null })
  assert.equal(beats.length, 1)
})
