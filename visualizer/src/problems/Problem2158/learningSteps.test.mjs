import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = plans => ({ input: { plans }, ...buildTrace({ plans }) })
const current = run([[1, 4], [2, 6], [0, 3]])

test('every requirement scene has its rule or edge-case scene and yields a beat', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.ok(ids.includes('paint-rule'))
  for (const id of Object.keys(edgeScenes)) assert.ok(ids.includes(id), id)
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene in every stage yields a narrated beat', () => {
  for (const item of guide.stages) {
    if (item.source === 'algorithm-trace') continue
    for (const scene of item.scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats[0].narration.length > 0, scene.id)
    }
  }
})

test('edge examples give the expected per-day answers from buildTrace', () => {
  assert.deepEqual(buildTrace({ plans: edgeExamples.repeat }).result, [3, 0])
  assert.deepEqual(buildTrace({ plans: edgeExamples.touching }).result, [2, 2])
  assert.deepEqual(buildTrace({ plans: edgeExamples.nested }).result, [5, 0])
  assert.deepEqual(buildTrace({ plans: edgeExamples.partial }).result, [3, 2, 1])
  assert.deepEqual(buildTrace({ plans: edgeExamples.gap }).result, [1, 2])
  assert.deepEqual(buildTrace({ plans: edgeExamples.boundary }).result, [60, 0])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phases = { day: 'day', paint: 'paint', skip: 'skip', done: 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const painted = getLearningSteps({ scene: { id: 'paint', title: 'Paint' }, run: current })
    .reduce((sum, beat) => sum + (beat.step.current === null ? 0 : 1), 0)
  assert.equal(painted, current.frames.filter(frame => frame.phase === 'paint').length)
})

test('every trace frame is covered by exactly one implementation scene', () => {
  const impl = stage('implementation').scenes.map(scene => scene.id)
  const covered = impl.flatMap(id => getLearningSteps({ scene: { id, title: id }, run: current }).map(beat => beat.step))
  assert.equal(covered.length, current.frames.length)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'done', title: 'Return' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
