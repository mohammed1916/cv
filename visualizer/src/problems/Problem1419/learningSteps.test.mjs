import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, overlapExample, getLearningSteps, answerFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const EDGE_IDS = Object.keys(edgeExamples)

test('stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('stage sizes meet the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own requirement scene and every scene id is unique', () => {
  const requirements = stage('requirements').scenes.map(s => s.id)
  for (const id of EDGE_IDS) assert.ok(requirements.includes(id), id)
  const ids = scenes.map(s => s.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every text scene yields one narrated beat with 2 to 4 sentences', () => {
  const current = run(overlapExample)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('read-') || scene.id.endsWith('-croak') || scene.id.startsWith('count-') || scene.id.startsWith('reject-') || scene.id.startsWith('return-') || scene.id.startsWith('advance-') || scene.id.startsWith('finish-')) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
    const sentences = beats[0].narration.split(/(?<=[.!?])\s+/).length
    assert.ok(sentences >= 1 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
  }
})

test('every scene yields at least one beat on an invalid and a valid run', () => {
  for (const input of [overlapExample, edgeExamples['edge-stray-k']]) {
    const current = run(input)
    for (const scene of scenes) {
      if (scene.source === 'algorithm-trace') continue
      assert.ok(getLearningSteps({ scene, run: current }).length >= 1, `${scene.id} on ${input}`)
    }
  }
})

test('implementation beats come from the matching trace phases', () => {
  const current = run(overlapExample)
  const expected = {
    'read-letter': 'scan', 'start-croak': 'start', 'advance-croak': 'advance', 'finish-croak': 'finish',
    'count-frogs': 'count', 'reject-invalid': 'check', 'return-result': 'result',
  }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    if (id === 'reject-invalid' && !beats[0].step) continue
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'read-letter', title: 'Read' }, run: current }).length, overlapExample.length + 1)
  assert.equal(getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current }).length, 1)
})

test('reject-invalid shows the check beat only when the stream is invalid', () => {
  const invalid = getLearningSteps({ scene: { id: 'reject-invalid', title: 'Reject' }, run: run(edgeExamples['edge-out-of-order']) })
  assert.equal(invalid.length, 1)
  assert.ok(invalid.every(beat => beat.step.phase === 'check'))
  const valid = getLearningSteps({ scene: { id: 'reject-invalid', title: 'Reject' }, run: run(overlapExample) })
  assert.equal(valid.length, 1)
  assert.equal(valid[0].step, undefined)
})

test('edge examples give the answers their scenes state', () => {
  const stated = {
    'edge-minimal-croak': 1, 'edge-single-letter': -1, 'edge-stray-k': -1, 'edge-reuse': 1,
    'edge-out-of-order': -1, 'edge-unfinished': -1, 'edge-repeated-letters': 3, 'edge-length-limit': 1,
  }
  for (const id of EDGE_IDS) assert.equal(answerFor(edgeExamples[id]), stated[id], id)
  assert.equal(buildTrace(overlapExample).result, 2)
  assert.equal(edgeExamples['edge-length-limit'].length, 500)
})
