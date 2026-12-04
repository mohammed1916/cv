import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, teachingExample, scoreSplits, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stageOf = id => guide.stages.find(stage => stage.id === id)
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

const EDGE_SCENES = ['edge-minimum-length', 'edge-all-zeros', 'edge-all-ones', 'edge-zero-answer',
  'edge-forbidden-empty-left', 'edge-alternating-bits', 'edge-largest-input']
const IMPLEMENTATION = { 'count-ones': ['setup'], 'move-split': ['move'], 'score-split': ['score'], 'return-best': ['result'] }

test('stages appear in the required order with the required minimum sizes', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id),
    ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stageOf('requirements').scenes.length >= 8)
  assert.ok(stageOf('intuition').scenes.length >= 3)
  assert.ok(stageOf('alternatives').scenes.length >= 3)
  assert.equal(stageOf('selection').scenes.length, 1)
  assert.equal(stageOf('implementation').scenes.length, 4)
})

test('every requirement edge case has its own scene', () => {
  const requirements = stageOf('requirements').scenes.map(scene => scene.id)
  for (const id of EDGE_SCENES) assert.ok(requirements.includes(id), id)
  assert.equal(new Set(scenes.map(scene => scene.id)).size, scenes.length, 'scene ids are unique')
})

test('every text scene yields one narrated beat of two to four sentences', () => {
  const current = run(teachingExample)
  for (const scene of scenes) {
    if (scene.id in IMPLEMENTATION || scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, 1, scene.id)
    const count = sentences(beats[0].narration).length
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run(teachingExample)
  for (const [id, phases] of Object.entries(IMPLEMENTATION)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => phases.includes(beat.step.phase)), id)
  }
  const n = teachingExample.length
  assert.equal(getLearningSteps({ scene: { id: 'move-split', title: 'Move' }, run: current }).length, n - 1)
  assert.equal(getLearningSteps({ scene: { id: 'score-split', title: 'Score' }, run: current }).length, n - 1)
  assert.equal(getLearningSteps({ scene: { id: 'count-ones', title: 'Count' }, run: current }).length, 1)
  assert.equal(getLearningSteps({ scene: { id: 'return-best', title: 'Return' }, run: current }).length, 1)
})

test('edge examples produce the answers the scenes state', () => {
  assert.equal(buildTrace(edgeExamples.minimum).result, 2)
  assert.equal(buildTrace(edgeExamples.allZeros).result, 4)
  assert.equal(buildTrace(edgeExamples.allOnes).result, 2)
  assert.equal(buildTrace(edgeExamples.zeroAnswer).result, 0)
  assert.equal(buildTrace(edgeExamples.forbiddenEmptyLeft).result, 1)
  assert.equal([...edgeExamples.forbiddenEmptyLeft].filter(c => c === '1').length, 2)
  assert.equal(buildTrace(edgeExamples.alternating).result, 3)
  assert.equal(edgeExamples.largest.length, 500)
  assert.equal(buildTrace(edgeExamples.largest).result, 500)
  assert.equal(scoreSplits(edgeExamples.minimum).length, 1)
})
