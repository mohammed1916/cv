import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const stage = id => guide.stages.find(s => s.id === id)
const run = (n, rides) => ({ input: { n, rides }, ...buildTrace({ n, rides }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Independent oracle: try every subset of rides and keep the best non-overlapping one.
function oracle(n, rides) {
  let best = 0
  for (let m = 0; m < 1 << rides.length; m++) {
    const chosen = rides.filter((_, i) => m & (1 << i)).sort((a, b) => a[0] - b[0])
    let ok = true, total = 0
    for (let i = 0; i < chosen.length; i++) {
      if (i > 0 && chosen[i][0] < chosen[i - 1][1]) { ok = false; break }
      total += chosen[i][1] - chosen[i][0] + chosen[i][2]
    }
    if (ok) best = Math.max(best, total)
  }
  return best
}

const EDGE_EXPECTED = {
  'edge-meet-at-point': ['meet', 8],
  'edge-long-ride': ['long', 29],
  'edge-start-not-one': ['lateStart', 7],
  'edge-overlap': ['overlap', 7],
  'edge-zero-tip': ['zeroTip', 3],
  'edge-adjacent': ['adjacent', 4],
}

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8, `requirements has ${ids.length} scenes`)
  for (const id of [...Object.keys(EDGE_EXPECTED), 'edge-invalid-ride']) assert.ok(ids.includes(id), id)
})

test('every scene yields narrated beats of two to four sentences', () => {
  const current = run(6, [[1, 3, 1], [3, 6, 2], [2, 5, 4]])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('each edge requirement scene yields one beat that states the example answer', () => {
  for (const [id, [key, expected]] of Object.entries(EDGE_EXPECTED)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.includes(`The answer is ${expected}.`), id)
    assert.equal(buildTrace(edgeExamples[key]).result, expected, key)
  }
  const invalid = getLearningSteps({ scene: { id: 'edge-invalid-ride', title: 'Invalid' }, run: null })
  assert.equal(invalid.length, 1)
})

test('implementation scenes take their beats from the matching trace phase', () => {
  const current = run(6, [[1, 3, 1], [3, 6, 2]])
  const phases = { 'start-road': 'start', 'reach-point': 'point', 'take-ride': 'ride', 'report-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    if (frames.length) {
      assert.equal(beats.length, frames.length, id)
      assert.ok(beats.every(beat => beat.step.phase === phase), id)
    } else {
      assert.equal(beats.length, 1, id)
      assert.equal(beats[0].step, undefined, id)
    }
  }
})

test('the take-ride scene shows a ride beat only when a ride improves the total', () => {
  const none = getLearningSteps({ scene: { id: 'take-ride', title: 'Take' }, run: run(4, [[1, 2, 0]]) })
  assert.ok(none.length >= 1)
  const taken = getLearningSteps({ scene: { id: 'take-ride', title: 'Take' }, run: run(6, [[1, 3, 1], [3, 6, 2]]) })
  assert.ok(taken.every(beat => beat.step?.phase === 'ride'))
})

test('authored examples are valid and produce the answers the scenes describe', () => {
  const keys = Object.keys(edgeExamples)
  assert.ok(keys.length <= 6)
  for (const key of keys) {
    const { n, rides } = edgeExamples[key]
    assert.deepEqual(parseInput(JSON.stringify({ n, rides })), { n, rides }, key)
    assert.equal(buildTrace({ n, rides }).result, oracle(n, rides), key)
  }
  for (const [id, [key, expected]] of Object.entries(EDGE_EXPECTED)) {
    assert.equal(oracle(edgeExamples[key].n, edgeExamples[key].rides), expected, id)
  }
})
