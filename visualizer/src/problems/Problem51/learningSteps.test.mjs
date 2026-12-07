import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENES, PHASES_BY_SCENE, MAX_TRACE_BEATS, edgeBeatData, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = n => buildTrace(parseInput(String(n)))

// Independent oracle: count column orders (one queen per row and column) whose diagonals never repeat.
function oracle(n) {
  let count = 0
  const walk = (row, cols) => {
    if (row === n) { count++; return }
    for (let c = 0; c < n; c++) {
      if (cols.includes(c)) continue
      if (cols.some((pc, pr) => Math.abs(pc - c) === row - pr)) continue
      walk(row + 1, [...cols, c])
    }
  }
  walk(0, [])
  return count
}

test('guide has the required stages and sources', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('every scene has authored narration or trace beats', () => {
  for (const n of [1, 4]) {
    const current = run(n)
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) assert.ok(typeof beat.narration === 'string' && beat.narration.trim() && beat.narration !== scene.title, scene.id)
    }
  }
})

test('edge sizes are valid input, match the oracle, and show a frame that makes their point', () => {
  for (const [key, n] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(String(n)), key)
    assert.equal(edgeAnswers[key], oracle(n), key)
    assert.equal(run(n).result.length, edgeAnswers[key], key)
  }
  for (const id of Object.keys(EDGE_SCENES)) {
    const { sample, frame } = edgeBeatData(id)
    assert.ok(sample.frames.includes(frame), id)
    assert.ok(EDGE_SCENES[id].test(frame), `${id} found no frame that matches its point`)
  }
})

test('implementation beats are real frames of the matching phases, capped', () => {
  for (const n of [1, 4, 5]) {
    const current = run(n)
    for (const [id, phases] of Object.entries(PHASES_BY_SCENE)) {
      const beats = getLearningSteps({ scene: { id, title: id }, run: current })
      assert.ok(beats.length <= MAX_TRACE_BEATS, id)
      for (const beat of beats) {
        if (!beat.step) continue
        assert.ok(current.frames.includes(beat.step), id)
        assert.ok(phases.includes(beat.step.phase), id)
      }
    }
  }
})
