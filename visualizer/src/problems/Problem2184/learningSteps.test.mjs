import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of edges) assert.ok(id, id)
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run({ height: 3, width: 3, bricks: [1, 2] })
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge-case scenes yield a beat even without a run', () => {
  for (const id of ['edge-full-width-brick', 'edge-brick-limit', 'edge-self-clash']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.equal(beats.length, 1, id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ height: 3, width: 3, bricks: [1, 2] })
  const layouts = getLearningSteps({ scene: { id: 'build-layouts', title: 'Layouts' }, run: current })
  assert.ok(layouts.length >= 1 && layouts.every(beat => beat.step.phase === 'layouts'))
  const rows = getLearningSteps({ scene: { id: 'stack-rows', title: 'Rows' }, run: current })
  assert.equal(rows.length, 3)
  assert.ok(rows.every(beat => beat.step.phase === 'rows'))
  const result = getLearningSteps({ scene: { id: 'return-result', title: 'Result' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.phase, 'done')
})

test('authored edge examples produce the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.fullWidth).result, 1)
  assert.equal(buildTrace(edgeExamples.singleRow).result, 5)
  assert.equal(buildTrace(edgeExamples.noFit).result, 0)
  assert.equal(buildTrace(edgeExamples.reusedBrick).result, 1)
  assert.equal(buildTrace(edgeExamples.selfClash).result, 0)
  assert.equal(buildTrace(edgeExamples.alternating).result, 2)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
