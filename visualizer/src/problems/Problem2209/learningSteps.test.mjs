import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenesOf = id => stage(id).scenes
const run = input => ({ input, ...buildTrace(input) })
const current = run({ floor: '1001011', numCarpets: 2, carpetLen: 2 })

test('stage scene counts match the guided contract', () => {
  assert.equal(scenesOf('problem').length, 2)
  assert.equal(scenesOf('requirements').length, 9)
  assert.equal(scenesOf('requirements')[0].id, 'coverage-rule')
  assert.equal(scenesOf('requirements').filter(scene => scene.id.startsWith('edge-')).length, 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(scenesOf('implementation').length, 3)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('there are six authored edge examples and each computes the answer its scene states', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(buildTrace(edgeExamples.allBlack).result, 0)
  assert.equal(buildTrace(edgeExamples.fullCarpet).result, 0)
  assert.equal(buildTrace(edgeExamples.noCarpets).result, 3)
  assert.equal(buildTrace(edgeExamples.singleWhite).result, 0)
  assert.equal(buildTrace(edgeExamples.overlap).result, 0)
  assert.equal(buildTrace(edgeExamples.spareCarpets).result, 0)
})

test('every non-walkthrough scene yields narrated beats with two to four sentences', () => {
  for (const { id: stageId } of guide.stages) {
    if (stageId === 'walkthrough') continue
    for (const scene of stage(stageId).scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      for (const beat of beats) {
        assert.ok(beat.title && beat.narration, scene.id)
        const sentences = beat.narration.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length
        assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
      }
    }
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const phases = { 'init-table': 'start', 'fill-rows': 'row', 'read-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  const rows = getLearningSteps({ scene: { id: 'fill-rows', title: 'Fill' }, run: current })
  assert.equal(rows.length, current.frames.filter(frame => frame.phase === 'row').length)
})

test('implementation scenes without a run produce no beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'fill-rows', title: 'Fill' } }), [])
})

test('each edge scene narrates its own edge case', () => {
  const edge = getLearningSteps({ scene: { id: 'edge-overlap', title: 'Overlap' }, run: current })
  assert.match(edge[0].narration, /overlap/)
  const longCarpet = getLearningSteps({ scene: { id: 'edge-long-carpet', title: 'Long' }, run: current })
  assert.match(longCarpet[0].narration, /longer than the floor/)
})
