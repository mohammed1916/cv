import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = graph => ({ input: graph, ...buildTrace(graph) })

test('guided tutorial has the required stage layout', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('intuition').scenes.length >= 3, true)
  assert.equal(stage('alternatives').scenes.length >= 3, true)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own requirements scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('edge examples are valid inputs and produce the answers the narration states', () => {
  for (const graph of Object.values(edgeExamples)) assert.doesNotThrow(() => parseInput(JSON.stringify(graph)))
  assert.equal(buildTrace(edgeExamples.sharedSource).result, 5)
  assert.equal(buildTrace(edgeExamples.unreachable).result, -1)
  assert.equal(buildTrace(edgeExamples.destIsSource).result, 5)
  assert.equal(buildTrace(edgeExamples.sameSources).result, 3)
  assert.equal(buildTrace(edgeExamples.meetAtDest).result, 7)
  assert.equal(buildTrace(edgeExamples.sharedTail).result, 8)
  assert.equal(Object.keys(edgeExamples).length, 6)
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  const current = run(edgeExamples.sharedTail)
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
      assert.ok(beat.title)
    }
  }
})

test('implementation scenes draw beats from their matching trace phase', () => {
  const current = run(edgeExamples.sharedTail)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.every(beat => beat.step.phase === scene.phase), scene.id)
  }
  const meet = getLearningSteps({ scene: { id: 'meet', title: 'Meet' }, run: current })
  assert.equal(meet.length, 5)
})

test('edge scenes narrate the answer of their example graph', () => {
  const beat = getLearningSteps({ scene: { id: 'edge-unreachable-source', title: 'x' }, run: null })[0]
  assert.match(beat.narration, /answer is -1/)
  const shared = getLearningSteps({ scene: { id: 'edge-shared-tail', title: 'x' }, run: null })[0]
  assert.match(shared.narration, /answer is 8/)
})
