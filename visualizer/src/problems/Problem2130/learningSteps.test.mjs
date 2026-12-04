import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = values => ({ input: { values }, ...buildTrace({ values }) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.ok(requirements.includes('twin-rule'))
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([3, 7, 7, 2])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 7, 7, 2])
  const kinds = { start: 'start', pair: 'pair', move: 'move', done: 'done' }
  for (const [id, kind] of Object.entries(kinds)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === kind), id)
  }
  const pairs = getLearningSteps({ scene: { id: 'pair', title: 'pair' }, run: current })
  assert.equal(pairs.length, current.frames.filter(frame => frame.phase === 'pair').length)
})

test('text fallback is used when no run is supplied', () => {
  const beats = getLearningSteps({ scene: { id: 'move', title: 'Move' }, run: null })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('edge-case examples give the expected largest twin sums', () => {
  assert.equal(buildTrace({ values: edgeExamples.twoNodes }).result, 8)
  assert.equal(buildTrace({ values: edgeExamples.repeated }).result, 10)
  assert.equal(buildTrace({ values: edgeExamples.outermost }).result, 41)
  assert.equal(buildTrace({ values: edgeExamples.innerBest }).result, 18)
  assert.equal(buildTrace({ values: edgeExamples.maximum }).result, 200000)
  assert.equal(buildTrace({ values: edgeExamples.allMinimum }).result, 2)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('the longest allowed list has twenty paired steps', () => {
  const longest = buildTrace({ values: Array.from({ length: 40 }, (_, i) => i + 1) })
  assert.equal(longest.result, 41)
  assert.equal(longest.frames.filter(frame => frame.phase === 'pair').length, 20)
})
