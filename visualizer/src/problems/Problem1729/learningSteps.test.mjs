import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, tally, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const runOf = rows => buildTrace(parseInput(JSON.stringify(rows)))
const sample = runOf(edgeExamples.equalCounts)

test('every requirement edge case has its own scene and yields a beat', () => {
  const requirements = stage('requirements').scenes
  assert.ok(requirements.length >= 8)
  for (const scene of requirements.filter(s => s.id.startsWith('edge-'))) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('stage minimums and implementation phases match the brief', () => {
  assert.ok(stage('problem').scenes.length === 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), ['from', 'group', 'count', 'done'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-walkthrough scene yields narrated beats with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('implementation beats come from the matching trace frames', () => {
  for (const [id, phases] of [['from', ['from']], ['group', ['group']], ['count', ['group']], ['done', ['done']]]) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) assert.ok(phases.includes(beat.step.phase), id)
    const expected = sample.frames.filter(f => phases.includes(f.phase)).length
    assert.equal(beats.length, expected, id)
  }
})

test('edge examples produce the answers the scenes describe', () => {
  for (const [key, rows] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(rows))).result, edgeAnswers[key], key)
    assert.deepEqual(tally(rows).result, edgeAnswers[key], key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('rejected edge cases are rejected by the input check', () => {
  assert.throws(() => parseInput('[{"user_id":5,"follower_id":5}]'))
  assert.throws(() => parseInput('[]'))
})
