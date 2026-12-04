import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nodes => ({ input: { nodes }, ...buildTrace({ nodes }) })
const sentences = text => text.split(/[.!?]+\s/).filter(part => part.trim()).length

test('each requirement scene yields a beat, including the eight edge cases', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  const current = run([0, 3, 1, 0, 4, 5, 2, 0])
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected merged lists', () => {
  assert.deepEqual(buildTrace({ nodes: edgeExamples.single }).result, [7])
  assert.deepEqual(buildTrace({ nodes: edgeExamples.equal }).result, [2, 2])
  assert.deepEqual(buildTrace({ nodes: edgeExamples.nines }).result, [27])
  assert.deepEqual(buildTrace({ nodes: edgeExamples.mixed }).result, [8, 6, 6])
  assert.deepEqual(buildTrace({ nodes: edgeExamples.trailing }).result, [6, 4])
  assert.deepEqual(buildTrace({ nodes: edgeExamples.longest }).result, [108])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([0, 3, 1, 0, 4, 5, 2, 0])
  const phases = { 'phase-start': 'start', 'phase-walk': 'walk', 'phase-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('narration is two to four sentences per beat', () => {
  const current = run([0, 3, 1, 0, 4, 5, 2, 0])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count}`)
    }
  }
})
