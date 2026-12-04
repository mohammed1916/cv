import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('each requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.walls) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields a beat for a run', () => {
  const current = run(edgeExamples.distanceTie)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('edge examples give the expected answers from buildTrace', () => {
  assert.deepEqual(buildTrace(edgeExamples.startItem).result, [[0, 0]])
  assert.deepEqual(buildTrace(edgeExamples.walls).result, [[0, 0], [0, 1]])
  assert.deepEqual(buildTrace(edgeExamples.noItems).result, [])
  assert.deepEqual(buildTrace(edgeExamples.distanceTie).result, [[1, 0], [0, 1]])
  assert.deepEqual(buildTrace(edgeExamples.rowColTie).result, [[0, 1], [1, 0]])
  assert.deepEqual(buildTrace(edgeExamples.kLarger).result, [[0, 0], [1, 1]])
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.distanceTie)
  const phases = { 'impl-start': 'start', 'impl-visit': 'visit', 'impl-item': 'item', 'impl-rank': 'rank', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    if (beats[0].step) assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
  const items = getLearningSteps({ scene: { id: 'impl-item', title: 'Item' }, run: current })
  assert.equal(items.length, 2)
  const noItems = getLearningSteps({ scene: { id: 'impl-item', title: 'Item' }, run: run(edgeExamples.noItems) })
  assert.equal(noItems[0].step, undefined)
})
