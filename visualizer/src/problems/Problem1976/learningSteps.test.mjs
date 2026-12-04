import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, EDGE_SCENES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
const current = { input: edgeExamples.diamond, ...buildTrace(edgeExamples.diamond) }

test('every requirement edge case has its own scene that yields a beat', () => {
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8)
  for (const id of edges) {
    assert.ok(id in EDGE_SCENES, id)
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields narrated beats', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('edge-')) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  for (const phase of ['settle', 'relax', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i]))
  }
})

test('authored examples produce the answers the edge scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.direct).result, 1)
  assert.equal(buildTrace(edgeExamples.triangleTie).result, 2)
  assert.equal(buildTrace(edgeExamples.diamond).result, 2)
  assert.equal(buildTrace(edgeExamples.reset).result, 1)
  assert.equal(buildTrace(edgeExamples.isolated).result, 1)
  const reset = getLearningSteps({ scene: { id: 'edge-shorter-resets', title: 'Reset' } })[0].narration
  assert.ok(reset.includes('The answer for this example is 1.'))
  const ties = getLearningSteps({ scene: { id: 'edge-equal-routes', title: 'Ties' } })[0].narration
  assert.ok(ties.includes('The answer for this example is 2.'))
})

test('edge examples number at most six', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
