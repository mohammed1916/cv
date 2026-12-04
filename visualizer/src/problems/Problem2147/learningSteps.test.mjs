import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = corridor => ({ input: { corridor }, ...buildTrace({ corridor }) })

test('the requirements stage has the rule scene and eight edge-case scenes', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.includes('section-rule'))
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('every non-trace scene yields at least one narrated beat for the current run', () => {
  const current = run('SPSPPSPS')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected answers from the trace', () => {
  assert.equal(buildTrace({ corridor: edgeExamples.noSeats }).result, 0)
  assert.equal(buildTrace({ corridor: edgeExamples.oneSeat }).result, 0)
  assert.equal(buildTrace({ corridor: edgeExamples.oddSeats }).result, 0)
  assert.equal(buildTrace({ corridor: edgeExamples.twoSeats }).result, 1)
  assert.equal(buildTrace({ corridor: edgeExamples.adjacentPair }).result, 2)
  assert.equal(buildTrace({ corridor: edgeExamples.plantsBetween }).result, 3)
})

test('the edge-case examples stay within the six-input limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('SPSPPSPS')
  const phaseScenes = { 'find-seats': 'seats', 'divider-gap': 'gap', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(phaseScenes)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      assert.ok(current.frames.includes(beat.step), id)
      assert.equal(beat.step.phase, phase, id)
    }
  }
  // Four seats form two pairs, so exactly one gap frame is drawn.
  assert.equal(getLearningSteps({ scene: { id: 'divider-gap', title: 'Gap' }, run: current }).length, 1)
})

test('divider-gap falls back to a text beat when the corridor has one pair', () => {
  const beats = getLearningSteps({ scene: { id: 'divider-gap', title: 'Gap' }, run: run(edgeExamples.twoSeats) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
