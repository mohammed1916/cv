import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { getLearningSteps, EXAMPLES, EDGE_EXAMPLES } from './learningSteps.js'

const storyguide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = storyguide.guidedTutorial.stages
const scenesOf = id => stages.find(stage => stage.id === id)?.scenes ?? []
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runFor = input => buildTrace(input)

test('every scene yields at least one beat with narration', () => {
  for (const { input } of EXAMPLES) {
    const run = runFor(input)
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields no beat for ${JSON.stringify(input)}`)
      for (const beat of beats) assert.ok(beat.narration && beat.narration.length > 20, scene.id)
    }
  }
})

test('stage sizes meet the brief', () => {
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 4)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('scene ids are unique', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist for each edge example', () => {
  const ids = new Set(scenesOf('requirements').map(s => s.id))
  for (const id of ['req-absent', 'req-overlap', 'req-longer', 'req-single', 'req-whole']) assert.ok(ids.has(id), id)
  assert.equal(EDGE_EXAMPLES.length, 5)
})

test('example inputs are unique and at most six', () => {
  assert.ok(EXAMPLES.length <= 6)
  const keys = EXAMPLES.map(e => JSON.stringify(e.input))
  assert.equal(new Set(keys).size, keys.length)
})

test('implementation beats filter the matching trace phase', () => {
  const run = runFor({ sequence: 'mqmqmqzmq', word: 'mq' })
  const phaseFor = { 'impl-start': 'start', 'impl-try': 'try', 'impl-found': 'found', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseFor)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('a run with no positive count still reaches the found frame at zero', () => {
  const run = runFor({ sequence: 'mnopqr', word: 'ab' })
  const beats = getLearningSteps({ scene: { id: 'impl-found', title: 'Found' }, run })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step.snapshot.k, 0)
})

test('edge example answers match hand-checked values', () => {
  const answer = input => runFor(input).result
  assert.equal(answer({ sequence: 'mnopqr', word: 'ab' }), 0)
  assert.equal(answer({ sequence: 'xabaabax', word: 'aba' }), 2)
  assert.equal(answer({ sequence: 'abc', word: 'abcd' }), 0)
  assert.equal(answer({ sequence: 'q', word: 'q' }), 1)
  assert.equal(answer({ sequence: 'dodo', word: 'do' }), 2)
})
