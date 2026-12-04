import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = needed => ({ input: { needed }, ...buildTrace({ needed }) })

test('every requirement edge case has its own scene that yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, requirements.length)
  assert.ok(edges.length >= 8)
  for (const id of edges) {
    assert.ok(edgeScenes[id], `missing scene text for ${id}`)
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(4) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields narrated beats', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id === 'probe' || scene.id === 'done') continue
    const beats = getLearningSteps({ scene, run: run(12) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const current = run(61)
  const probe = getLearningSteps({ scene: { id: 'probe', title: 'Probe' }, run: current })
  assert.ok(probe.length > 0)
  assert.ok(probe.every(beat => beat.step.phase === 'probe'))
  assert.equal(probe.length, current.frames.filter(frame => frame.phase === 'probe').length)
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.result, current.result)
})

test('authored examples produce the answers the edge scenes describe', () => {
  assert.equal(buildTrace({ needed: edgeExamples.small }).result, 8)
  assert.equal(buildTrace({ needed: edgeExamples.exactFirst }).result, 8)
  assert.equal(buildTrace({ needed: edgeExamples.justAboveFirst }).result, 16)
  assert.equal(buildTrace({ needed: edgeExamples.exactSecond }).result, 16)
  assert.equal(buildTrace({ needed: edgeExamples.justAboveSecond }).result, 24)
  assert.equal(buildTrace({ needed: edgeExamples.largest }).result, 5040)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
