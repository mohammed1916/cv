import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeSceneExample, departedManagerIds, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const toEmployees = rows => rows.map(([id, name, manager, salary]) => ({ id, name, manager, salary }))
const run = rows => ({ input: { employees: toEmployees(rows) }, ...buildTrace({ employees: toEmployees(rows) }) })

test('every requirement edge case has its own scene, and each scene yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  const current = run(edgeExamples.ordered)
  for (const scene of requirements) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every scene in the guide yields at least one narrated beat', () => {
  const current = run(edgeExamples.threshold)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('implementation beats come from the frames with the matching phase', () => {
  const current = run(edgeExamples.ordered)
  for (const id of ['source', 'filter', 'join', 'order']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === id), id)
  }
})

test('authored examples produce the answers the edge scenes describe', () => {
  assert.deepEqual(departedManagerIds(edgeExamples.threshold), [2])
  assert.deepEqual(departedManagerIds(edgeExamples.nullManager), [5])
  assert.deepEqual(departedManagerIds(edgeExamples.presentHigh), [])
  assert.deepEqual(departedManagerIds(edgeExamples.selfManager), [])
  assert.deepEqual(departedManagerIds(edgeExamples.negative), [10])
  assert.deepEqual(departedManagerIds(edgeExamples.ordered), [3, 15, 20])
})

test('the solver trace agrees with the authored example answers', () => {
  for (const rows of Object.values(edgeExamples)) {
    assert.deepEqual(run(rows).result, departedManagerIds(rows))
  }
  for (const key of Object.values(edgeSceneExample)) assert.ok(edgeExamples[key], key)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
