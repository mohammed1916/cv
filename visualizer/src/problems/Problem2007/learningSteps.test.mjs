import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = changed => ({ input: changed, ...buildTrace(changed) })

// Answers hard-coded independently of the solver, so the test checks the examples against the expected outputs.
const expected = {
  odd: [],
  zeros: [0, 0],
  missing: [],
  duplicates: [1, 1],
  unsorted: [1, 4],
  chain: [2, 4],
}

test('every requirement edge case has its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(Object.keys(EDGE_SCENES).length >= 6)
  for (const id of Object.keys(EDGE_SCENES)) assert.ok(requirements.includes(id), id)
})

test('every scene yields at least one narrated beat for a current run', () => {
  const current = run(edgeExamples.chain)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every requirement edge scene yields a beat that states its answer', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    if (!EDGE_SCENES[scene.id]) continue
    const beats = getLearningSteps({ scene, run: run(edgeExamples[EDGE_SCENES[scene.id].key]) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.includes(`The answer is ${JSON.stringify(expected[EDGE_SCENES[scene.id].key])}.`), scene.id)
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  const current = run(edgeExamples.duplicates)
  for (const phase of ['start', 'smallest', 'match', 'done']) {
    const frames = current.frames.filter(frame => frame.phase === phase)
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.equal(beats.length, frames.length, phase)
    assert.ok(beats.every((beat, i) => beat.step === frames[i]), phase)
  }
})

test('the smallest-phase beats match the values that are picked', () => {
  const current = run(edgeExamples.chain)
  const picks = getLearningSteps({ scene: { id: 'smallest', title: 'Smallest' }, run: current }).map(beat => beat.step.snapshot.value)
  assert.deepEqual(picks, [2, 4])
})

test('edge examples produce the expected answers', () => {
  for (const [key, values] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace(values).result, expected[key], key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('example inputs pass the parser', () => {
  for (const values of Object.values(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(values)))
  }
})
