import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'
import { readFileSync } from 'node:fs'
import { examples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneOf = id => stages.flatMap(stage => stage.scenes).find(scene => scene.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

const sampleRun = buildTrace(parseInput(examples[0].input))

test('every scene yields at least one beat', () => {
  for (const stage of stages) {
    if (stage.source === 'algorithm-trace') continue
    for (const scene of stage.scenes) {
      const beats = getLearningSteps({ scene, run: sampleRun })
      assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
      for (const beat of beats) assert.ok(beat.narration.length > 0, scene.id)
    }
  }
})

test('narration is two to four sentences per beat', () => {
  for (const stage of stages) {
    if (stage.source === 'algorithm-trace') continue
    for (const scene of stage.scenes) {
      for (const beat of getLearningSteps({ scene, run: sampleRun })) {
        const count = sentences(beat.narration).length
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
      }
    }
  }
})

test('requirements stage has at least eight scenes, each with an edge example', () => {
  const requirements = stages.find(stage => stage.id === 'requirements')
  assert.ok(requirements.scenes.length >= 8)
  assert.equal(new Set(requirements.scenes.map(scene => scene.id)).size, requirements.scenes.length)
  for (const scene of requirements.scenes) {
    assert.ok(edgeScenes[scene.id], `${scene.id} has no example`)
    assert.ok(getLearningSteps({ scene }).length >= 1)
  }
})

test('edge scenes run on their own example without the current run', () => {
  for (const id of Object.keys(edgeScenes)) {
    assert.ok(sceneOf(id), `${id} is not in the guide`)
    const beats = getLearningSteps({ scene: sceneOf(id) })
    assert.match(beats[0].narration, /In this example the output rows are/)
  }
})

test('implementation beats filter the matching trace frames', () => {
  const run = buildTrace(parseInput(examples[4].input))
  const rows = run.input.length
  const expected = { 'phase-start': 'start', 'phase-transform': 'transform', 'phase-order': 'order', 'phase-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: sceneOf(id), run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
  assert.equal(getLearningSteps({ scene: sceneOf('phase-transform'), run }).length, rows)
})

test('examples are valid, distinct, and at most six', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(example => example.input)).size, examples.length)
  for (const example of examples) assert.doesNotThrow(() => parseInput(example.input))
})

test('implementation scenes return no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: sceneOf('phase-transform') }), [])
})
