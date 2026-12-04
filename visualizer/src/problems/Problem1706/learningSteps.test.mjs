import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { getLearningSteps, EDGE_EXAMPLES, edgeRun } from './learningSteps.js'
import { buildTrace, parseInput, examples } from './algorithm.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// A run where every trace phase occurs: a moving ball, a trapped ball and a finished result.
const fullRun = buildTrace(parseInput('[[1,1,1]]'))

test('every scene yields at least one beat with a 2 to 4 sentence narration', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: fullRun })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) {
      assert.ok(beat.narration && beat.title, `empty beat in ${scene.id}`)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('stage counts match the brief', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = scenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist and each has a fixed edge run', () => {
  const ids = scenes.map(scene => scene.id).filter(id => id.startsWith('edge-'))
  assert.deepEqual(ids.sort(), Object.keys(EDGE_EXAMPLES).sort())
  for (const id of ids) {
    const beats = getLearningSteps({ scene: scenes.find(scene => scene.id === id), run: fullRun })
    assert.equal(beats.length, 1)
    assert.deepEqual(beats[0].run.result, edgeRun(id).result)
  }
})

test('edge example inputs are part of the authored examples and are not duplicated', () => {
  const inputs = examples.map(example => example.input)
  assert.equal(new Set(inputs).size, inputs.length)
  assert.ok(examples.length <= 6)
  for (const text of Object.values(EDGE_EXAMPLES)) assert.ok(inputs.includes(text), text)
})

test('edge results follow the rules', () => {
  assert.deepEqual(edgeRun('edge-v-trap').result, [-1, -1])
  assert.deepEqual(edgeRun('edge-wall-stop').result, [1, 2, -1])
  assert.deepEqual(edgeRun('edge-single-column').result, [-1])
})

test('implementation beats filter the matching trace phase', () => {
  const phaseOf = { 'impl-drop': 'drop', 'impl-move': 'move', 'impl-trap': 'trap', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: scenes.find(scene => scene.id === id), run: fullRun })
    const expected = fullRun.frames.filter(frame => frame.phase === phase)
    assert.ok(beats.length >= 1)
    if (expected.length) {
      assert.equal(beats.length, expected.length, id)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
    } else {
      assert.equal(beats[0].step, null, id)
    }
  }
})

test('the move and trap beats appear for a grid that moves and traps', () => {
  const moveBeats = getLearningSteps({ scene: scenes.find(scene => scene.id === 'impl-move'), run: fullRun })
  const trapBeats = getLearningSteps({ scene: scenes.find(scene => scene.id === 'impl-trap'), run: fullRun })
  assert.ok(moveBeats.every(beat => beat.step.phase === 'move'))
  assert.ok(trapBeats.every(beat => beat.step.phase === 'trap'))
  assert.ok(moveBeats.length >= 1 && trapBeats.length >= 1)
})
