import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { getLearningSteps, edgeExamples, sentences } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const scenesOf = stage => stage.scenes ?? []
const stageNamed = id => guide.stages.find(stage => stage.id === id)
const allScenes = guide.stages.flatMap(scenesOf)

const sample = buildTrace(parseInput(edgeExamples[4].input))

test('guide stages are in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stageNamed('walkthrough').source, 'algorithm-trace')
})

test('stage scene counts meet the brief', () => {
  assert.ok(scenesOf(stageNamed('requirements')).length >= 8)
  assert.ok(scenesOf(stageNamed('intuition')).length >= 3)
  assert.ok(scenesOf(stageNamed('alternatives')).length >= 3)
  assert.equal(scenesOf(stageNamed('selection')).length, 1)
  assert.equal(scenesOf(stageNamed('implementation')).length, 3)
})

test('scene ids are unique', () => {
  const ids = allScenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with 2 to 4 sentences', () => {
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    for (const beat of beats) {
      const count = sentences(beat.narration).length
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('edge scenes exist and each has an example input', () => {
  const requirementIds = new Set(scenesOf(stageNamed('requirements')).map(s => s.id))
  for (const sceneId of ['same-age-players', 'equal-scores-and-ages', 'decreasing-scores', 'single-player']) {
    assert.ok(requirementIds.has(sceneId), `missing edge scene ${sceneId}`)
    assert.ok(edgeExamples.some(e => e.sceneId === sceneId), `no example for ${sceneId}`)
  }
})

test('examples are unique, within the cap, and parse', () => {
  assert.ok(edgeExamples.length <= 6)
  assert.equal(new Set(edgeExamples.map(e => e.input)).size, edgeExamples.length)
  for (const example of edgeExamples) assert.doesNotThrow(() => buildTrace(parseInput(example.input)))
})

test('implementation beats filter the matching trace phase', () => {
  const expect = { 'sort-players': 'sort', 'extend-teams': 'extend', 'report-result': 'done' }
  for (const [sceneId, phase] of Object.entries(expect)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: sample })
    const frames = sample.frames.filter(f => f.phase === phase)
    assert.equal(beats.length, frames.length, sceneId)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
})

test('no run gives no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: allScenes[0], run: null }), [])
})
