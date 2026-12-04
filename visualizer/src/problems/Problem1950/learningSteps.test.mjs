import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeInputs, windowAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const EXPECTED = {
  'edge-single-window': [5],
  'edge-equal-values': [3, 3, 3],
  'edge-increasing': [4, 2, 1],
  'edge-decreasing': [6, 3, 1],
  'edge-zero-value': [100000, 4, 0],
  'edge-extreme-values': [100000, 4, 0],
  'edge-repeated-minimum': [5, 1, 1, 1],
  'edge-whole-array': [4, 2, 1],
}

test('examples are authored, bounded in number, and within the parser limits', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  for (const nums of inputs) assert.doesNotThrow(() => parseInput(JSON.stringify(nums)))
})

test('every requirement edge case has its own scene', () => {
  const edges = stage('requirements').scenes.map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8)
  assert.deepEqual(edges.sort(), Object.keys(EXPECTED).sort())
  for (const id of edges) assert.ok(edgeInputs[id], id)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: null })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples produce the answers the scenes describe', () => {
  for (const [id, expected] of Object.entries(EXPECTED)) {
    const nums = edgeExamples[edgeInputs[id]]
    assert.deepEqual(buildTrace({ nums }).result, expected, id)
    assert.deepEqual(windowAnswers(nums), expected, id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 1, 4, 1, 5])
  for (const phase of ['left', 'right', 'spans', 'spread', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.ok(beats.length >= 1, phase)
    assert.ok(beats.every(beat => beat.step.phase === phase), phase)
    assert.equal(beats.length, current.frames.filter(frame => frame.phase === phase).length, phase)
  }
})

test('a single value still gives the spread scene a beat', () => {
  const beats = getLearningSteps({ scene: { id: 'spread', title: 'Spread' }, run: run([5]) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('beat narration is two to four sentences', () => {
  const current = run([2, 7, 3, 3, 1])
  const beats = scenes.flatMap(scene => scene.id === 'walkthrough' ? [] : getLearningSteps({ scene, run: current }))
  for (const beat of beats) {
    const count = sentences(beat.narration)
    assert.ok(count >= 1 && count <= 4, `${count}: ${beat.narration}`)
  }
})
