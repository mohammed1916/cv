import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps, edgeRun } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = Object.fromEntries(guide.guidedTutorial.stages.map(stage => [stage.id, stage]))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runOf = input => buildTrace(parseInput(input))

const sampleRuns = [
  runOf(EDGE_EXAMPLES[0].input),
  runOf('{"n":5,"rounds":[1,3,2,5,4,1]}'),
]

test('1560 guided stages have the required scene counts and order', () => {
  assert.deepEqual(guide.guidedTutorial.stages.map(stage => stage.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.problem.scenes.length, 2)
  assert.ok(stages.requirements.scenes.length >= 8)
  assert.ok(stages.intuition.scenes.length >= 3)
  assert.ok(stages.alternatives.scenes.length >= 3)
  assert.equal(stages.selection.scenes.length, 1)
  assert.equal(stages.implementation.scenes.length, 4)
  assert.equal(stages.walkthrough.source, 'algorithm-trace')
  const ids = guide.guidedTutorial.stages.flatMap(stage => (stage.scenes ?? []).map(scene => scene.id))
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('1560 every authored scene yields beats with 2 to 4 sentences of narration', () => {
  for (const stage of guide.guidedTutorial.stages) {
    for (const scene of stage.scenes ?? []) {
      for (const run of sampleRuns) {
        const beats = getLearningSteps({ scene, run })
        assert.ok(beats.length >= 1, `${scene.id} yields a beat`)
        for (const beat of beats) {
          const count = sentences(beat.narration)
          assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences: ${beat.narration}`)
        }
      }
    }
  }
})

test('1560 edge scenes exist in the requirements stage and use their own edge inputs', () => {
  const requirementIds = new Set(stages.requirements.scenes.map(scene => scene.id))
  assert.equal(EDGE_EXAMPLES.length, 6)
  assert.equal(new Set(EDGE_EXAMPLES.map(example => example.input)).size, 6, 'edge inputs are distinct')
  for (const example of EDGE_EXAMPLES) {
    assert.ok(requirementIds.has(example.id), `${example.id} is a requirements scene`)
    const beats = getLearningSteps({ scene: { id: example.id, title: example.label }, run: sampleRuns[0] })
    assert.equal(beats.length, 1)
    assert.deepEqual(beats[0].run.input, parseInput(example.input))
    assert.equal(edgeRun(example.id).result.join(','), beats[0].run.result.join(','))
  }
})

test('1560 edge inputs produce the answers their scenes describe', () => {
  const answers = Object.fromEntries(EDGE_EXAMPLES.map(example => [example.id, edgeRun(example.id).result]))
  assert.deepEqual(answers['edge-no-wrap'], [3, 4])
  assert.deepEqual(answers['edge-wrap-full-tie'], [1, 2, 3, 4, 5])
  assert.deepEqual(answers['edge-wrap-gap'], [1, 2, 3, 4, 5, 6, 8])
  assert.deepEqual(answers['edge-start-equals-finish'], [2])
  assert.deepEqual(answers['edge-two-sectors'], [1, 2])
  assert.deepEqual(answers['edge-repeated-sector'], [1, 2, 3, 4, 5, 6])
})

test('1560 implementation beats filter the matching trace frames', () => {
  const run = sampleRuns[1]
  const expected = { 'trace-start': 'start', 'trace-walk': 'walk', 'trace-range': 'range', 'trace-done': 'done' }
  for (const [sceneId, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run })
    const frames = run.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, sceneId)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], `${sceneId} beat ${i} uses its frame`))
  }
  assert.equal(getLearningSteps({ scene: { id: 'trace-walk', title: 'w' }, run }).length, run.input.rounds.length - 1)
})

test('1560 requirement and intuition beats describe the same answers as the solver', () => {
  const run = sampleRuns[1]
  const [beat] = getLearningSteps({ scene: { id: 'expected-output', title: 'Answer' }, run })
  assert.match(beat.narration, new RegExp(`\\[${run.result.join(', ')}\\]`))
})
