import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, answerFor, getLearningSteps, parseInput } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const EDGE_IDS = stage('requirements').scenes.map(s => s.id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const current = buildTrace({ employees: [[2, 'Ann'], [3, null], [4, 'Bo']], salaries: [[2, 5000], [4, 700]] })
const run = { ...current, input: { employees: [[2, 'Ann'], [3, null], [4, 'Bo']], salaries: [[2, 5000], [4, 700]] } }

test('requirements has one scene per edge case', () => {
  const edgeCases = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases
  assert.equal(EDGE_IDS.length, edgeCases.length)
  assert.ok(EDGE_IDS.length >= 8)
  for (const id of EDGE_IDS) assert.match(id, /^edge-/)
})

test('every requirement edge scene yields a beat of 2 to 4 sentences', () => {
  for (const id of EDGE_IDS.filter(id => !['edge-empty-tables', 'edge-duplicate-salary'].includes(id))) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${id}: ${n} sentences`)
    }
  }
})

test('every scene yields beats with title and narration', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(b => b.title && b.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  for (const id of ['source', 'join', 'group', 'order']) {
    const expected = run.frames.filter(frame => frame.phase === id)
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beats.length, expected.length, id)
    assert.ok(beats.length >= 1, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, expected[i])
      assert.equal(beat.step.phase, id)
    })
  }
})

test('implementation scenes yield no beats without a run', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'join', title: 'Left joins' }, run: null }), [])
})

test('edge examples are at most six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.deepEqual(answerFor(edgeExamples.missingSalary), [2])
  assert.deepEqual(answerFor(edgeExamples.nullName), [3])
  assert.deepEqual(answerFor(edgeExamples.orphanSalary), [7])
  assert.deepEqual(answerFor(edgeExamples.emptyName), [])
  assert.deepEqual(answerFor(edgeExamples.noSalaryRows), [6, 8])
  assert.deepEqual(answerFor(edgeExamples.unsortedRows), [2, 5])
  const narrated = getLearningSteps({ scene: { id: 'edge-empty-name', title: 'x' }, run })[0].narration
  assert.ok(narrated.endsWith('Answer for this example: [].'))
})

test('rejected edge cases are rejected by the input check', () => {
  assert.throws(() => parseInput(JSON.stringify({ employees: [], salaries: [] })))
  assert.throws(() => parseInput(JSON.stringify({ employees: [[1, 'Ann']], salaries: [[1, 5], [1, 6]] })))
  for (const id of ['edge-empty-tables', 'edge-duplicate-salary']) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run })
    assert.equal(beat.step, undefined)
    assert.ok(beat.narration.length > 0)
  }
})
