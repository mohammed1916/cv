import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeCases, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length
const runOf = tasks => ({ input: { tasks, sessionTime: 4 }, ...buildTrace({ tasks, sessionTime: 4 }) })

test('every requirement edge case is its own scene and yields a beat', () => {
  const scenes = stage('requirements').scenes
  const edges = scenes.filter(s => s.id.startsWith('edge-'))
  assert.equal(edges.length, Object.keys(edgeCases).length)
  assert.ok(edges.length >= 8)
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: null })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration, scene.id)
    const n = sentences(beats[0].narration)
    assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const run = runOf([1, 1, 2, 2])
  for (const id of ['start', 'mask', 'done']) {
    const scene = stage('implementation').scenes.find(s => s.id === id)
    const beats = getLearningSteps({ scene, run })
    const frames = run.frames.filter(f => f.phase === id)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i])
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${id} beat has ${n} sentences`)
    })
  }
})

test('authored examples produce the answers the edge scenes state', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [id, edge] of Object.entries(edgeCases)) {
    if (!edge.example) continue
    const base = edgeExamples[edge.example]
    const tasks = edge.reversed ? [...base.tasks].reverse() : base.tasks
    const { result } = buildTrace({ tasks, sessionTime: base.sessionTime })
    assert.equal(result, edge.answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(`The answer is ${edge.answer}.`), id)
  }
})

test('the invalid-task edge case is rejected by the parser', () => {
  assert.throws(() => parseInput(JSON.stringify({ tasks: [7], sessionTime: 5 })))
})

test('greedy in input order really needs more sessions than the answer for its example', () => {
  const { tasks, sessionTime } = edgeExamples.greedyTrap
  let loads = []
  for (const t of tasks) {
    const i = loads.findIndex(load => load + t <= sessionTime)
    if (i >= 0) loads[i] += t; else loads.push(t)
  }
  assert.equal(loads.length, 3)
  assert.equal(buildTrace({ tasks, sessionTime }).result, 2)
})
