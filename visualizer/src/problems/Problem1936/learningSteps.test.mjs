import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const EDGE_SCENES = ['edge-single-rung', 'edge-first-rung-far', 'edge-exact-multiple', 'edge-not-multiple', 'edge-gap-equals-dist', 'edge-gap-one-over', 'edge-consecutive-rungs', 'edge-wide-dist']

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of EDGE_SCENES) assert.ok(requirements.includes(id), id)
  assert.equal(EDGE_SCENES.length, 8)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of EDGE_SCENES) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || ['climb', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: null })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const current = run(parseInput(JSON.stringify({ rungs: [2, 5, 9], dist: 3 })))
  const climb = getLearningSteps({ scene: { id: 'climb', title: 'Climb' }, run: current })
  assert.equal(climb.length, 3)
  assert.ok(climb.every(beat => beat.step.phase === 'climb'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.match(done[0].narration, /total number of rungs to add is 1\b/)
})

test('edge examples are within the authored limit and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  const expected = {
    single: 0, far: 3, exact: 2, uneven: 2, boundary: 1, wide: 0,
  }
  for (const [key, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, expected[key], key)
  }
})

test('edge scene narration states the answer of its example', () => {
  const answers = { single: 0, far: 3, exact: 2, uneven: 2, boundary: 1, wide: 0 }
  const usedBy = { 'edge-single-rung': 'single', 'edge-first-rung-far': 'far', 'edge-exact-multiple': 'exact', 'edge-not-multiple': 'uneven', 'edge-gap-equals-dist': 'boundary', 'edge-gap-one-over': 'boundary', 'edge-consecutive-rungs': 'wide', 'edge-wide-dist': 'wide' }
  for (const id of EDGE_SCENES) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.endsWith(`The answer is ${answers[usedBy[id]]}${usedBy[id] === 'far' ? ' rungs' : ''}.`), id)
  }
})
