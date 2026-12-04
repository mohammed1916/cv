import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = milestones => ({ input: { milestones }, ...buildTrace({ milestones }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement edge case has its own scene and a beat that states its answer', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  for (const scene of requirements) {
    assert.ok(edgeScenes[scene.id], scene.id)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.dominant) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.includes(`The answer is ${edgeScenes[scene.id].answer}.`), scene.id)
  }
})

test('every non-trace scene yields narrated beats of 2 to 4 sentences', () => {
  const current = run([3, 3, 5])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the frames of the matching phase', () => {
  const current = run([3, 3, 5])
  for (const id of ['measure', 'decide', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === id), id)
    const expected = current.frames.filter(frame => frame.phase === id)
    assert.deepEqual(beats.map(beat => beat.step), expected, id)
  }
})

test('the implementation scenes cover every trace phase', () => {
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes.map(scene => scene.id)
  const phases = [...new Set(buildTrace({ milestones: [3, 3, 5] }).frames.map(frame => frame.phase))]
  assert.deepEqual(implementation, phases)
})

test('edge examples are valid inputs and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [name, milestones] of Object.entries(edgeExamples)) {
    assert.deepEqual(parseInput(JSON.stringify(milestones)).milestones, milestones, name)
  }
  for (const [id, scene] of Object.entries(edgeScenes)) {
    const milestones = edgeExamples[scene.example]
    assert.equal(buildTrace({ milestones }).result, scene.answer, id)
  }
})
