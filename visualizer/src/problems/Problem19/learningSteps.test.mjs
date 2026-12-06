import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, runFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const sentenceCount = text => text.trim().split(/(?<=[.!?])\s+/).filter(Boolean).length
const current = runFor('[3,7,11,15,19]; 2')

test('stage sizes match the required structure', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('implementation scenes cover every trace phase exactly once from the filtered trace', () => {
  const impl = stage('implementation')
  assert.equal(impl.source, 'algorithm-trace-filtered')
  const tracePhases = impl.scenes.map(scene => scene.tracePhase)
  assert.deepEqual(tracePhases, ['init', 'pointers_init', 'fast_advance', 'fast_step', 'gap_ready', 'both_advance', 'found_target', 'removing', 'done'])
  const { phases } = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
  assert.deepEqual(tracePhases, phases)
})

test('every scene id is unique', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every non-walkthrough scene yields a narrated beat for the current run', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('authored text beats are two to four sentences', () => {
  for (const scene of scenes.filter(item => !item.tracePhase)) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentenceCount(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('trace scenes replay only frames of their own phase', () => {
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.every(beat => beat.step?.phase === scene.tracePhase), scene.id)
  }
})

test('edge examples are six authored inputs that parse and give the expected answers', () => {
  const entries = Object.entries(edgeExamples)
  assert.equal(entries.length, 6)
  const expected = {
    head: [10, 14],
    only: [],
    tail: [2, 4, 6, 8],
    twoNodes: [2],
    duplicates: [4, 4, 9],
    negative: [-3, -7, 12],
  }
  for (const [key, text] of entries) {
    const parsed = parseInput(text)
    assert.deepEqual(buildTrace(parsed).result, expected[key], key)
  }
})

test('edge scenes for examples show the example trace', () => {
  const tail = getLearningSteps({ scene: { id: 'edge-tail-removal', title: 'Tail' }, run: current })
  assert.equal(tail.length, 1)
})
