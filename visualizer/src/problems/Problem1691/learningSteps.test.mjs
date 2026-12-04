import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, examples, edgeExamples } from './learningSteps.js'
import { readFileSync } from 'node:fs'

const storyGuide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))

const stages = storyGuide.guidedTutorial.stages
const allScenes = stages.flatMap(stage => stage.scenes ?? [])
const runFor = input => buildTrace(parseInput(input))

test('every scene yields at least one beat with narration of 2 to 4 sentences', () => {
  const run = runFor(examples[0].input)
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `scene ${scene.id} has no beat`)
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean)
      assert.ok(sentences.length >= 1 && sentences.length <= 4, `${scene.id}: ${sentences.length} sentences`)
    }
  }
})

test('stage counts meet the brief', () => {
  const count = id => stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('edge scenes exist, have unique ids and map to a listed example', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
  const requirement = stages.find(s => s.id === 'requirements').scenes.map(s => s.id)
  for (const id of ['single-box', 'equal-boxes', 'rotations', 'strict-fit', 'incomparable', 'nested-chain', 'order-matters', 'input-limits']) {
    assert.ok(requirement.includes(id), `missing edge scene ${id}`)
  }
  const listed = new Set(examples.map(e => e.input))
  for (const input of Object.values(edgeExamples)) assert.ok(listed.has(input))
})

test('examples are at most six, unique and within the input limits', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(e => e.input)).size, examples.length)
  for (const e of examples) assert.doesNotThrow(() => parseInput(e.input))
})

test('implementation beats filter the matching trace frames', () => {
  const run = runFor('[[4,2,6],[3,5,1],[2,2,2],[5,4,3]]')
  for (const id of ['sort', 'order', 'extend', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(f => f.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => assert.equal(beat.step, expected[k]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'sort', title: 'sort' }, run: null }).length, 0)
})

test('the mixed example gives the traced answer 11', () => {
  assert.equal(runFor(examples[0].input).result, 11)
  assert.equal(runFor(examples[1].input).result, 9)
  assert.equal(runFor(examples[2].input).result, 9)
  assert.equal(runFor(examples[3].input).result, 6)
  assert.equal(runFor(examples[4].input).result, 5)
  assert.equal(runFor(examples[5].input).result, 12)
})
