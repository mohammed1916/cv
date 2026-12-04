import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, phases } from './algorithm.js'
import { edgeExamples, getLearningSteps, totalsOf } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const sentences = text => (text.match(/[.!?](?=\s|$)/g) ?? []).length
const requirementIds = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
const runOf = rows => ({ input: rows, ...buildTrace(rows) })

test('requirements has one scene per edge case, at least eight', () => {
  assert.ok(requirementIds.length >= 8)
  assert.equal(new Set(requirementIds).size, requirementIds.length)
  assert.equal(guide.stages.find(stage => stage.id === 'requirements').scenes.length, requirementIds.length)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of requirementIds) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: runOf(edgeExamples.adjacent) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
    const n = sentences(beats[0].narration)
    assert.ok(n >= 2 && n <= 4, `${id} has ${n} sentences`)
  }
})

test('every non-trace scene yields beats with 2 to 4 sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: runOf(edgeExamples.unordered) })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const current = runOf(edgeExamples.unordered)
  for (const id of ['from', 'sum', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, id)
    })
  }
  assert.ok(phases.some(p => p.id === 'sum'))
})

test('the implementation scene ids are all trace phases', () => {
  const implementation = guide.stages.find(stage => stage.id === 'implementation').scenes.map(scene => scene.id)
  for (const id of implementation) assert.ok(phases.some(p => p.id === id), id)
})

test('edge examples are at most six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge examples produce the answers the scenes describe', () => {
  const sumFor = (rows, emp) => totalsOf(rows).filter(r => r.emp_id === emp).map(r => r.total_time)
  assert.deepEqual(sumFor(edgeExamples.adjacent, 7), [12])
  assert.deepEqual(sumFor(edgeExamples.oneMinute, 1), [1])
  assert.deepEqual(sumFor(edgeExamples.sameEmployeeTwoDays, 4), [30, 60])
  assert.deepEqual(sumFor(edgeExamples.twoEmployeesOneDay, 2), [3])
  assert.deepEqual(sumFor(edgeExamples.twoEmployeesOneDay, 9), [9])
  assert.deepEqual(sumFor(edgeExamples.unordered, 3), [30])
  assert.deepEqual(sumFor(edgeExamples.fullDay, 5), [1439])
  assert.deepEqual(totalsOf([]), [])
})
