import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = stage => stage.scenes ?? []
const allScenes = stages.flatMap(sceneOf)
const run = buildTrace(parseInput(examples[0].input))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene yields a beat for the reference run', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `scene ${scene.id} has no beat`)
    for (const beat of beats) assert.ok(beat.narration.length > 0)
  }
})

test('narration is two to four sentences per beat', () => {
  for (const scene of allScenes) {
    for (const beat of getLearningSteps({ scene, run })) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `scene ${scene.id} has ${n} sentences`)
    }
  }
})

test('stage counts meet the brief', () => {
  const byId = Object.fromEntries(stages.map(stage => [stage.id, stage]))
  assert.ok(sceneOf(byId.requirements).length >= 8)
  assert.ok(sceneOf(byId.intuition).length >= 3)
  assert.ok(sceneOf(byId.alternatives).length >= 3)
  assert.equal(sceneOf(byId.selection).length, 1)
  assert.equal(byId.walkthrough.source, 'algorithm-trace')
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('edge scenes exist and each example has a matching scene', () => {
  const ids = new Set(allScenes.map(scene => scene.id))
  for (const id of ['req-duplicate-rows', 'req-partner-many-leads', 'req-empty-table', 'req-same-date-two-makes', 'req-same-make-two-dates']) {
    assert.ok(ids.has(id), `missing edge scene ${id}`)
  }
  assert.ok(edgeExamples.length <= 6)
  const inputs = new Set()
  for (const example of edgeExamples) {
    assert.ok(ids.has(example.id))
    assert.ok(!inputs.has(example.input), 'duplicate example input')
    inputs.add(example.input)
    assert.ok(!examples.some(item => item.input === example.input), 'example repeats a page example')
    assert.equal(buildTrace(parseInput(example.input)).frames.at(-1).phase, 'done')
  }
})

test('implementation beats filter the matching trace frames', () => {
  const impl = stages.find(stage => stage.id === 'implementation')
  for (const scene of sceneOf(impl)) {
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(frame => frame.phase === scene.id)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
  assert.deepEqual(getLearningSteps({ scene: sceneOf(impl)[0], run: null }), [])
})
