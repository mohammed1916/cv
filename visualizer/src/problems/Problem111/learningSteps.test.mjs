import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENES, TRACE_SCENE_PHASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => buildTrace(parseInput(JSON.stringify(input)))

// Independent oracle: breadth-first search over the level-order array; the first level with a leaf is the answer.
function oracle(arr) {
  if (!arr.length) return 0
  const nodes = [{ i: 0, depth: 1 }]
  const kids = []
  let next = 1
  const queue = [0]
  const children = new Map()
  while (queue.length) {
    const at = queue.shift()
    const left = next < arr.length && arr[next] !== null ? next : null; next++
    const right = next < arr.length && arr[next] !== null ? next : null; next++
    children.set(at, [left, right])
    for (const c of [left, right]) if (c !== null) queue.push(c)
  }
  let level = [0], depth = 1
  while (level.length) {
    if (level.some(i => children.get(i).every(c => c === null))) return depth
    level = level.flatMap(i => children.get(i).filter(c => c !== null))
    depth++
  }
  return 0
}
const SAMPLES = [[4, 2, 8, null, 1, 6], [], [2, null, 3]]
const REJECTED = []

test('guide has the required stages and sources', () => {
  const ids = guide.stages.map(stage => stage.id)
  for (const id of ['problem', 'requirements', 'intuition', 'selection', 'implementation']) assert.ok(ids.includes(id), id)
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  const walkthrough = guide.stages.find(stage => stage.id === 'walkthrough')
  if (walkthrough) assert.equal(walkthrough.source, 'algorithm-trace')
})

test('every scene has authored narration or trace beats', () => {
  for (const input of SAMPLES) {
    const current = run(input)
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) assert.ok(typeof beat.narration === 'string' && beat.narration.trim() && beat.narration !== scene.title, scene.id)
    }
  }
})

test('edge examples are valid input and match the independent oracle', () => {
  for (const [key, input] of Object.entries(edgeExamples)) {
    if (REJECTED.includes(key)) { assert.throws(() => run(input), key); continue }
    assert.doesNotThrow(() => run(input), key)
    assert.deepEqual(edgeAnswers[key], oracle(input), key)
    assert.deepEqual(run(input).result, edgeAnswers[key], key)
  }
  for (const key of Object.values(EDGE_SCENES)) assert.ok(key in edgeExamples, key)
})

test('implementation beats are real frames of their scene', () => {
  for (const input of SAMPLES) {
    const current = run(input)
    for (const [id, rule] of Object.entries(TRACE_SCENE_PHASES)) {
      for (const beat of getLearningSteps({ scene: { id, title: id }, run: current })) {
        const frame = beat.frame
        if (!frame) continue
        assert.ok(current.frames.includes(frame), id)
        assert.ok(frame.phase === rule, id)
      }
    }
  }
})
