import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES, EDGE_EXAMPLE_LIST, PHASE_SCENES, facts } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])

const runFor = (word1, word2) => buildTrace(parseInput(JSON.stringify({ word1, word2 })))
const runs = [runFor('abbcc', 'aabbc'), runFor('aabc', 'aabd'), runFor('ab', 'abc'), runFor('xxxy', 'xxyy')]

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('storyguide stages are in the required order with required minimums', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, Object.keys(PHASE_SCENES).length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  const ids = allScenes.map(scene => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
})

test('every scene yields at least one beat with 2 to 4 sentences of narration', () => {
  for (const run of runs) {
    for (const scene of allScenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} yields a beat`)
      for (const beat of beats) {
        assert.equal(typeof beat.narration, 'string', `${scene.id} narration`)
        const count = sentences(beat.narration)
        assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences: ${beat.narration}`)
      }
    }
  }
})

test('edge scenes exist in the requirements stage and each has an edge example', () => {
  const requirementIds = new Set(stage('requirements').scenes.map(scene => scene.id))
  for (const id of Object.keys(EDGE_EXAMPLES)) {
    assert.ok(requirementIds.has(id), `${id} is a requirement scene`)
  }
  assert.ok(Object.keys(EDGE_EXAMPLES).length >= 6)
})

test('edge examples are distinct, at most six, and their declared answers match the trace', () => {
  assert.ok(EDGE_EXAMPLE_LIST.length <= 6)
  const inputs = EDGE_EXAMPLE_LIST.map(e => `${e.word1}/${e.word2}`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const [id, edge] of Object.entries(EDGE_EXAMPLES)) {
    const run = runFor(edge.word1, edge.word2)
    assert.equal(run.result, edge.result, `${id} trace result`)
    assert.equal(facts(edge.word1, edge.word2).result, edge.result, `${id} oracle result`)
    const beats = getLearningSteps({ scene: { id, title: id } })
    assert.equal(beats.length, 1)
    assert.match(beats[0].narration, new RegExp(`Result: ${edge.result}\\.`))
  }
})

test('implementation beats filter the matching trace frames', () => {
  for (const run of runs) {
    for (const [sceneId, phase] of Object.entries(PHASE_SCENES)) {
      const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run })
      const expected = run.frames.filter(frame => frame.phase === phase)
      if (expected.length) {
        assert.equal(beats.length, expected.length, `${sceneId} beat count`)
        beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
        beats.forEach(beat => assert.equal(beat.step.phase, phase))
      } else {
        assert.equal(beats[0].step, null, `${sceneId} has no frame for this pair`)
      }
    }
  }
})

test('frequency beat is skipped when letter sets differ', () => {
  const run = runFor('ab', 'abc')
  const beats = getLearningSteps({ scene: { id: 'build-frequencies', title: 'x' }, run })
  assert.equal(beats.length, 1)
  assert.match(beats[0].narration, /does not run/)
})

test('edge scenes need no run and do not depend on the current input', () => {
  const scene = { id: 'req-counts', title: 'x' }
  assert.deepEqual(getLearningSteps({ scene }), getLearningSteps({ scene, run: runs[0] }))
})
