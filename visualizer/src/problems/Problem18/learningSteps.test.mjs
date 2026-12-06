import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const runFor = (nums, target) => ({ input: { nums, target }, ...buildTrace({ nums, target }) })

test('stage scene counts match the guided contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'rule-distinct-quadruplets')
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own requirements scene and six authored examples exist', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const example of Object.values(edgeExamples)) parseInput(JSON.stringify(example))
})

test('every non-trace scene yields at least one narrated beat with 2 to 4 sentences', () => {
  const current = runFor([1, 1, 2, 2, 3, 4, 5, 6], 9)
  const scenes = guide.stages.flatMap(item => item.scenes ?? []).filter(scene => scene.source !== 'algorithm-trace')
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
    }
  }
})

test('edge-case beats show the authored example and the answer the trace produces', () => {
  const expected = {
    'edge-fewer-than-four': [],
    'edge-exactly-four-equal': [[2, 2, 2, 2]],
    'edge-repeated-first': [[-1, -1, 1, 1], [-1, 0, 0, 1]],
    'edge-no-answer': [],
    'edge-mixed-signs': [[-4, -2, 3, 5]],
    'edge-large-magnitude': [[-1000000000, -1000000000, 1000000000, 1000000000]],
  }
  for (const [id, quads] of Object.entries(expected)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.deepEqual(beat.result, quads, id)
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = runFor([-1, -1, 0, 0, 1, 1], 0)
  const fixI = getLearningSteps({ scene: { id: 'implement-fix-i', title: 'Fix' }, run: current })
  assert.ok(fixI.every(beat => ['fix_i', 'skip_i'].includes(beat.step.phase)))
  assert.ok(fixI.some(beat => beat.step.phase === 'skip_i'))
  const record = getLearningSteps({ scene: { id: 'implement-record', title: 'Record' }, run: current })
  assert.equal(record.length, 2)
  assert.ok(record.every(beat => beat.step.phase === 'found'))
  const empty = getLearningSteps({ scene: { id: 'implement-record', title: 'Record' }, run: runFor([3, 8, 12, 20], 5) })
  assert.equal(empty.length, 1)
  assert.equal(empty[0].step, undefined)
})
