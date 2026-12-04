import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, TRACE_PHASES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenesOf = stage => (stage.scenes ?? [])
const allScenes = guide.stages.filter(s => s.source !== 'algorithm-trace').flatMap(s => s.scenes.map(scene => ({ stage: s.id, scene })))

const runFor = text => buildTrace(parseInput(text))
const SAMPLES = [...EDGE_EXAMPLES.map(e => e.input), '{"positions":[1,2],"m":2}', '{"positions":[1,5,6,12],"m":3}']
  .map(runFor)

const sentenceCount = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every non-walkthrough scene yields at least one beat with 2 to 4 sentences', () => {
  for (const run of SAMPLES) {
    for (const { scene } of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields no beat`)
      for (const beat of beats) {
        const n = sentenceCount(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences: ${beat.narration}`)
      }
    }
  }
})

test('stage scene counts meet the brief', () => {
  assert.ok(scenesOf(stage('requirements')).length >= 8)
  assert.ok(scenesOf(stage('intuition')).length >= 3)
  assert.ok(scenesOf(stage('alternatives')).length >= 3)
  assert.equal(scenesOf(stage('selection')).length, 1)
  assert.deepEqual(scenesOf(stage('implementation')).map(s => s.id), TRACE_PHASES)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene id is unique across the tutorial', () => {
  const ids = allScenes.map(({ scene }) => scene.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('edge scenes exist in the requirements stage', () => {
  const ids = scenesOf(stage('requirements')).map(s => s.id)
  for (const edge of ['two-balls-endpoints', 'every-basket-used', 'unsorted-positions']) {
    assert.ok(ids.includes(edge), `missing ${edge}`)
  }
})

test('edge examples give the expected answers', () => {
  assert.equal(runFor(EDGE_EXAMPLES[0].input).result, 18)
  assert.equal(runFor(EDGE_EXAMPLES[1].input).result, 4)
  assert.equal(runFor(EDGE_EXAMPLES[2].input).result, 7)
})

test('implementation beats filter the matching trace frames', () => {
  const run = runFor(EDGE_EXAMPLES[2].input)
  for (const phase of TRACE_PHASES) {
    const scene = { id: phase, title: phase }
    const beats = getLearningSteps({ scene, run })
    const expected = run.frames.filter(f => f.phase === phase)
    if (!expected.length) {
      assert.equal(beats.length, 1)
      assert.equal(beats[0].step, undefined)
      continue
    }
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, phase)
    })
  }
})

test('the two-ball endpoint scene states the span only when m is 2', () => {
  const two = runFor(EDGE_EXAMPLES[0].input)
  const text = getLearningSteps({ scene: { id: 'two-balls-endpoints', title: 'x' }, run: two })[0].narration
  assert.match(text, /So the answer is 18\./)
  const three = runFor('{"positions":[1,5,6,12],"m":3}')
  assert.match(getLearningSteps({ scene: { id: 'two-balls-endpoints', title: 'x' }, run: three })[0].narration, /does not apply directly/)
})
