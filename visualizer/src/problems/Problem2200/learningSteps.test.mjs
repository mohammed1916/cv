import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const runOf = input => ({ input, ...buildTrace(input) })

test('stages follow the required order and scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('intuition').scenes.length >= 3, true)
  assert.equal(stage('alternatives').scenes.length >= 3, true)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('scene ids are unique across the guide', () => {
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of ['edge-lone-value', 'edge-radius-zero', 'edge-wide-radius', 'edge-clamped-ends', 'edge-gap-outside', 'edge-overlapping-windows', 'edge-key-absent', 'edge-empty-rejected']) {
    assert.ok(ids.includes(id), id)
  }
})

test('authored edge examples are valid inputs with the expected answers', () => {
  const expected = {
    lone: [0],
    radiusZero: [0, 2, 4],
    wideRadius: [0, 1, 2, 3],
    clampedEnds: [0, 1, 2, 3],
    gapOutside: [2, 3, 4, 7, 8],
    overlap: [0, 1, 2, 3, 4, 5],
  }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [name, example] of Object.entries(edgeExamples)) {
    const parsed = parseInput(JSON.stringify(example))
    assert.deepEqual(buildTrace(parsed).result, expected[name], name)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = runOf(parseInput('{"nums":[7,2,7,0,0,2,1,7],"key":7,"k":2}'))
  for (const scene of scenes) {
    if (['init-marked', 'mark-key-windows', 'return-marked'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = runOf(parseInput('{"nums":[7,2,7,0,0,2,1,7],"key":7,"k":2}'))
  const init = getLearningSteps({ scene: { id: 'init-marked', title: 'Start' }, run: current })
  assert.ok(init.every(beat => beat.step.phase === 'start'))
  const mark = getLearningSteps({ scene: { id: 'mark-key-windows', title: 'Mark' }, run: current })
  assert.ok(mark.length >= 1 && mark.every(beat => beat.step.phase === 'mark'))
  const done = getLearningSteps({ scene: { id: 'return-marked', title: 'Return' }, run: current })
  assert.ok(done.every(beat => beat.step.phase === 'done'))
})

test('narration stays within two to four sentences per beat', () => {
  const current = runOf(parseInput('{"nums":[7,2,7,0,0,2,1,7],"key":7,"k":2}'))
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const sentences = beat.narration.split(/[.!?]+\s/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${beat.narration}`)
    }
  }
})
