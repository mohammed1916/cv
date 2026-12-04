import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples, examples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => (stage.source === 'algorithm-trace' ? [] : stage.scenes.map(scene => ({ stage: stage.id, scene }))))
const run = buildTrace(parseInput('{"mat":[[1,0,1],[0,1,0],[1,0,0]]}'))

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every non-walkthrough scene yields at least one beat with 2 to 4 sentences', () => {
  for (const { scene } of scenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    for (const beat of beats) {
      assert.equal(typeof beat.narration, 'string')
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('stage minimums: requirements 8, intuition 3, alternatives 3, selection 1, implementation one per phase', () => {
  const byStage = id => guide.stages.find(stage => stage.id === id).scenes
  assert.ok(byStage('requirements').length >= 8)
  assert.ok(byStage('intuition').length >= 3)
  assert.ok(byStage('alternatives').length >= 3)
  assert.equal(byStage('selection').length, 1)
  assert.deepEqual(byStage('implementation').map(scene => scene.id), ['impl-setup', 'impl-scan', 'impl-check', 'impl-record', 'impl-done'])
  const ids = scenes.map(({ scene }) => scene.id)
  assert.equal(new Set(ids).size, ids.length, 'scene ids must be unique')
})

test('edge scenes exist and each has a matching authored example', () => {
  const edgeIds = scenes.map(({ scene }) => scene.id).filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 5)
  for (const id of edgeIds) assert.ok(edgeExamples.some(example => example.sceneId === id), `${id} lacks an example`)
  for (const example of edgeExamples) {
    assert.equal(buildTrace(parseInput(example.input)).result, example.result, example.label)
  }
})

test('edge examples are distinct, at most six, and carry narration that names the edge', () => {
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(example => example.input)).size, examples.length)
  const beat = getLearningSteps({ scene: { id: 'edge-full-row', title: 'Full row' }, run })[0]
  assert.match(beat.narration, /full row/i)
})

test('implementation beats filter the matching trace phase', () => {
  const phaseOf = { 'impl-setup': 'setup', 'impl-scan': 'scan', 'impl-check': 'check', 'impl-record': 'record', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phaseOf)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(frame => frame.phase === phase)
    if (expected.length === 0) {
      assert.equal(beats[0].step, undefined, `${id} should not carry a frame`)
      continue
    }
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => {
      assert.equal(beat.step, expected[k])
      assert.equal(beat.step.phase, phase)
    })
  }
})

test('the record beat for a run with no special cell explains the skip', () => {
  const none = buildTrace(parseInput('{"mat":[[0,0],[0,0]]}'))
  const beat = getLearningSteps({ scene: { id: 'impl-record', title: 'Count' }, run: none })[0]
  assert.match(beat.narration, /stays at 0/)
})
