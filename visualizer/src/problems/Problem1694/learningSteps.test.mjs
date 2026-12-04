import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput, examples } from './algorithm.js'
import { getLearningSteps, edgeExamples } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = id => (stage(id).scenes ?? []).map(s => s.id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runOf = text => buildTrace(parseInput(text))
const EDGE = ['four-tail', 'three-tail', 'two-tail', 'minimum-digits', 'separator-runs', 'no-singleton']

test('guided stages are in the required order with the required scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(sceneIds('requirements').length >= 8)
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
  assert.deepEqual(sceneIds('implementation'), ['clean', 'triples', 'tail', 'done'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene yields a beat with 2 to 4 sentences for every example', () => {
  const runs = examples.map(example => runOf(example.input))
  for (const s of guide.stages) {
    for (const scene of s.scenes ?? []) {
      for (const run of runs) {
        const beats = getLearningSteps({ scene, run })
        assert.ok(beats.length >= 1, `${scene.id} has no beat`)
        for (const beat of beats) {
          const count = sentences(beat.narration)
          assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
        }
      }
    }
  }
})

test('every scene yields a beat even without a run', () => {
  for (const s of guide.stages) {
    for (const scene of s.scenes ?? []) {
      assert.ok(getLearningSteps({ scene, run: null }).length >= 1, scene.id)
    }
  }
})

test('edge scenes exist in the requirements stage and have authored inputs', () => {
  for (const id of EDGE) {
    assert.ok(sceneIds('requirements').includes(id), `missing scene ${id}`)
    assert.ok(edgeExamples[id], `missing edge input ${id}`)
    assert.ok(getLearningSteps({ scene: { id }, run: runOf(edgeExamples[id]) }).length >= 1)
  }
})

test('edge inputs show the edge they are named for', () => {
  const tail = id => runOf(edgeExamples[id]).frames.filter(f => f.phase === 'tail')
  assert.equal(tail('four-tail').at(-1).activeLine, 8)
  assert.equal(runOf(edgeExamples['four-tail']).result, '72-96')
  assert.equal(tail('three-tail').at(-1).activeLine, 9)
  assert.equal(runOf(edgeExamples['three-tail']).result, '314-159')
  assert.equal(runOf(edgeExamples['two-tail']).result, '650-31')
  assert.equal(runOf(edgeExamples['minimum-digits']).digits.length, 2)
  assert.match(edgeExamples['separator-runs'], /--/)
  assert.ok(runOf(edgeExamples['no-singleton']).blocks.every(b => b.length >= 2))
})

test('edge inputs are unique, at most six, and taken from the examples list', () => {
  const inputs = Object.values(edgeExamples)
  assert.equal(new Set(inputs).size, inputs.length)
  const listed = new Set(examples.map(e => e.input))
  for (const input of inputs) assert.ok(listed.has(input), input)
  assert.ok(examples.length <= 6)
  assert.equal(new Set(examples.map(e => e.input)).size, examples.length)
})

test('implementation beats filter the matching trace frames', () => {
  const run = runOf('"1-2-3-4-5-6-7"')
  for (const id of ['clean', 'triples', 'tail', 'done']) {
    const expected = run.frames.filter(f => f.phase === id)
    const beats = getLearningSteps({ scene: { id }, run })
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
  assert.equal(getLearningSteps({ scene: { id: 'triples' }, run: runOf('"7-2-9-6"') })[0].step, null)
})
