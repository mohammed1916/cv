import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = height => buildTrace(parseInput(height))

// Brute-force reference used only to check the authored examples produce the answers the scenes state.
const bruteForce = h => {
  let best = 0
  for (let i = 0; i < h.length; i++) for (let j = i + 1; j < h.length; j++) best = Math.max(best, (j - i) * Math.min(h[i], h[j]))
  return best
}

test('requirements stage has one rule and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.filter(id => id.startsWith('requirement-')).length, 1)
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('stage scene counts meet the guide requirements', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-trace scene yields narrated beats with a title', () => {
  const current = run(edgeExamples.tallEnds)
  for (const scene of scenes) {
    if (scene.id.startsWith('impl-')) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(edgeExamples.tallEnds)
  const phases = { 'impl-setup': 'start', 'impl-area': 'compute', 'impl-move': 'move', 'impl-return': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step?.phase === phase), id)
  }
})

test('authored edge examples are valid and produce the answers the trace reports', () => {
  for (const [name, heights] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(heights), name)
    assert.equal(run(heights).result, bruteForce(heights), name)
  }
  assert.equal(Object.keys(edgeExamples).length, 6)
})

test('edge-case narration matches the example it describes', () => {
  assert.equal(run(edgeExamples.twoWalls).result, 2)
  assert.equal(run(edgeExamples.equalWalls).result, 8)
  assert.equal(run(edgeExamples.allZero).result, 0)
  assert.equal(run(edgeExamples.zeroWalls).result, 12)
})
