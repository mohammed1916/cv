import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, answerFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = grid => ({ input: { grid }, ...buildTrace({ grid }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of ['edge-no-five', 'edge-one-row', 'edge-one-column', 'edge-one-cell', 'edge-corner-on-border', 'edge-min-of-two', 'edge-tie-corners', 'edge-unit-value']) assert.ok(requirements.includes(id), id)
})

test('the stage scene counts match the required structure', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes?.length ?? 0
  assert.equal(count('problem'), 2)
  assert.equal(count('requirements'), 9)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 3)
  assert.equal(guide.stages.find(stage => stage.id === 'implementation').source, 'algorithm-trace-filtered')
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
})

test('there are exactly six authored example grids with the expected answers', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.equal(answerFor(edgeExamples.noFive), 0)
  assert.equal(answerFor(edgeExamples.row), 1)
  assert.equal(answerFor(edgeExamples.column), 2)
  assert.equal(answerFor(edgeExamples.oneCell), 1)
  assert.equal(answerFor(edgeExamples.border), 1)
  assert.equal(answerFor(edgeExamples.mixed), 4)
})

test('every non-walkthrough scene yields narrated beats of two to four sentences', () => {
  const current = run([[3, 8, 1], [7, 2, 6], [11, 4, 8]])
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run([[2, 5], [10, 1]])
  const phases = { 'setup-factors': 'setup', 'corner-arms': 'corner', 'return-best': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  const corners = getLearningSteps({ scene: { id: 'corner-arms', title: 'Corners' }, run: current })
  assert.equal(corners.length, 4)
})

test('a missing run gives no implementation beats', () => {
  assert.deepEqual(getLearningSteps({ scene: { id: 'corner-arms', title: 'Corners' }, run: null }), [])
})
