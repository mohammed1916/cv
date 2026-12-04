import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeInput, edgeLegal, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const EDGE_IDS = ['edge-run-open', 'edge-own-neighbour', 'edge-corner-diagonal', 'edge-gap-stops-ray', 'edge-single-flank', 'edge-long-run', 'edge-colour-swap', 'edge-no-neighbour']

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  for (const id of EDGE_IDS) assert.ok(requirements.includes(id), id)
  assert.ok(requirements.length >= 8)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of EDGE_IDS) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields a beat for the current run', () => {
  const current = run(edgeExamples.singleFlank)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run(edgeExamples.cornerDiagonal)
  const rays = getLearningSteps({ scene: { id: 'rays', title: 'Walk' }, run: current })
  assert.ok(rays.length >= 1)
  assert.ok(rays.every(beat => beat.step.phase === 'rays'))
  assert.equal(rays.length, current.frames.filter(frame => frame.phase === 'rays').length)
  const done = getLearningSteps({ scene: { id: 'done', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.result, current.result)
})

test('edge-case examples produce the answers the scenes describe', () => {
  for (const id of EDGE_IDS) {
    assert.equal(buildTrace(edgeInput(id)).result, edgeLegal(id), id)
  }
})

test('authored examples are within the limit of six', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
