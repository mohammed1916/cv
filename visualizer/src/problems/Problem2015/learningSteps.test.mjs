import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, describeSegments, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = buildings => ({ input: buildings, ...buildTrace(buildings) })

test('every edge case in the requirements stage has its own scene that yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  for (const scene of requirements) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.membership) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields narrated beats', () => {
  const current = run(edgeExamples.membership)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the trace frames of the matching phase', () => {
  const current = run(edgeExamples.adjacent)
  for (const phase of ['start', 'sweep', 'merge', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i], phase))
  }
})

test('authored examples produce the answers the edge scenes describe', () => {
  const expected = {
    membership: [[1, 8, 4]],
    gap: [[1, 3, 5], [6, 9, 5]],
    single: [[1, 30, 30]],
    adjacent: [[2, 7, 10]],
    touching: [[1, 3, 6], [3, 5, 2]],
    stacked: [[2, 6, 4]],
  }
  for (const [name, segments] of Object.entries(expected)) {
    assert.deepEqual(buildTrace(edgeExamples[name]).result, segments, name)
  }
  const floor = getLearningSteps({ scene: { id: 'edge-floor-rounding', title: 'Floor' }, run: run(edgeExamples.stacked) })
  assert.ok(floor[0].narration.includes(describeSegments(expected.stacked)))
})

test('examples stay within the authored limit and the parser domain', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
