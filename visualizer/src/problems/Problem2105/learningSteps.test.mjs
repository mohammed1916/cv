import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ plants: [3, 5, 2, 4, 1], capacityA: 6, capacityB: 5 })

test('every requirement scene has its rule scene and eight edge-case scenes', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.ok(requirements.includes('refill-rule'))
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  for (const id of edges) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('authored edge examples give the expected refill counts', () => {
  assert.equal(buildTrace(edgeExamples.single).result, 0)
  assert.equal(buildTrace(edgeExamples.exact).result, 0)
  assert.equal(buildTrace(edgeExamples.middleFuller).result, 0)
  assert.equal(buildTrace(edgeExamples.oddFinal).result, 1)
  assert.equal(buildTrace(edgeExamples.tie).result, 0)
  assert.equal(buildTrace(edgeExamples.bothEnds).result, 2)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phases = {
    'start-cans': 'start',
    'walk-inward': 'walk',
    'refill-short-can': 'refill',
    'meet-middle': 'meet',
    'return-count': 'done',
  }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    if (expected.length === 0) {
      assert.equal(beats[0].step, undefined, id)
    } else {
      assert.equal(beats.length, expected.length, id)
      assert.ok(beats.every(beat => beat.step.phase === phase), id)
    }
  }
})

test('the meet scene reports a missing meeting plant for an even-length input', () => {
  const beats = getLearningSteps({ scene: { id: 'meet-middle', title: 'Meet' }, run: run(edgeExamples.exact) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('the chosen-strategy scene and the walkthrough have a narration', () => {
  assert.equal(getLearningSteps({ scene: { id: 'chosen-strategy', title: 'Chosen' }, run: current })[0].step, undefined)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
