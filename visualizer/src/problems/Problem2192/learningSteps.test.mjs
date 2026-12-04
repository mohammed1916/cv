import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EXAMPLE_FOR, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = input => ({ input, ...buildTrace(parseInput(JSON.stringify(input))) })
const current = run({ n: 5, edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]] })

test('requirements stage has the rule scene and eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids[0], 'ancestor-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('authored edge examples produce the expected ancestor lists', () => {
  assert.equal(edgeExamples.noEdges.n, 2)
  assert.deepEqual(buildTrace(edgeExamples.noEdges).result, [[], []])
  assert.deepEqual(buildTrace(edgeExamples.single).result, [[]])
  assert.deepEqual(buildTrace(edgeExamples.chain).result, [[], [0], [0, 1]])
  assert.deepEqual(buildTrace(edgeExamples.diamond).result, [[], [0], [0], [0, 1, 2]])
  assert.deepEqual(buildTrace(edgeExamples.mergingSources).result, [[], [], [0, 1], [0, 1, 2]])
  assert.deepEqual(buildTrace(edgeExamples.eightNodes).result, [[], [], [], [], [0, 1], [0, 1, 4], [2], [0, 1, 2, 3, 4, 5, 6]])
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('edge-case scenes use examples that exist', () => {
  for (const key of Object.values(EXAMPLE_FOR)) assert.ok(edgeExamples[key], key)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const map = { sources: 'start', propagate: 'process', result: 'done' }
  for (const [id, phase] of Object.entries(map)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
})

test('propagate with no edges narrates the childless nodes from the trace', () => {
  const none = run(edgeExamples.noEdges)
  const beats = getLearningSteps({ scene: { id: 'propagate', title: 'Pass' }, run: none })
  assert.ok(beats.length >= 1)
  assert.ok(beats.every(beat => beat.step && /no children/.test(beat.step.message)))
})

test('propagate falls back to text when there are no process frames', () => {
  const beats = getLearningSteps({ scene: { id: 'propagate', title: 'Pass' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
