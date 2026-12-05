import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edgeIds = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edgeIds.length, 8)
  for (const id of edgeIds) assert.ok(edgeScenes[id], id)
})

test('the example set has six authored inputs with distinct shapes', () => {
  const keys = Object.keys(edgeExamples)
  assert.equal(keys.length, 6)
  assert.equal(new Set(keys.map(key => JSON.stringify(edgeExamples[key]))).size, 6)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run(edgeExamples.duplicateEdge)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge-case scenes produce the answers they describe', () => {
  const expected = {
    'edge-single-node': true,
    'edge-zero-label': true,
    'edge-direction-ignored': true,
    'edge-isolated-node': false,
    'edge-too-many-edges': false,
    'edge-self-loop': false,
    'edge-duplicate-edge': false,
    'edge-right-count-cycle': false,
  }
  for (const [scene, example] of Object.entries(edgeScenes)) {
    assert.equal(buildTrace(edgeExamples[example]).result, expected[scene], scene)
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run(edgeExamples.duplicateEdge)
  const phases = { 'impl-count': 'count', 'impl-init': 'init', 'impl-find': 'find', 'impl-join': 'union', 'impl-cycle': 'cycle', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    if (beats[0].step) assert.ok(beats.every(beat => beat.step.phase === phase), id)
  }
})

test('the cycle step runs only when the input has a cycle', () => {
  const cyclic = getLearningSteps({ scene: { id: 'impl-cycle', title: 'Cycle' }, run: run(edgeExamples.selfLoop) })
  assert.ok(cyclic.every(beat => beat.step?.phase === 'cycle'))
  assert.equal(cyclic.length, 1)
  const clear = getLearningSteps({ scene: { id: 'impl-cycle', title: 'Cycle' }, run: run(edgeExamples.singleNode) })
  assert.equal(clear.length, 1)
  assert.equal(clear[0].step, undefined)
})

test('the walkthrough stage is execution, not authored scenes', () => {
  const walkthrough = guide.stages.find(stage => stage.id === 'walkthrough')
  assert.equal(walkthrough.source, 'algorithm-trace')
})
