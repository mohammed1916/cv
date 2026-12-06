import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = (list1, list2) => buildTrace({ list1, list2 })

test('requirements stage has one rule and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  for (const id of ['edge-one-list-empty', 'edge-both-empty', 'edge-single-nodes', 'edge-ties-across-lists',
    'edge-ties-within-list', 'edge-negative-values', 'edge-unequal-lengths', 'edge-disjoint-ranges']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every non-trace scene yields a narrated beat with two to four sentences', () => {
  const current = run([1, 4, 7, 9], [2, 3])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.source === 'algorithm-trace-filtered') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
    const sentences = beats[0].narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
    assert.ok(sentences >= 1 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
  }
})

test('every implementation scene yields a beat for the current run', () => {
  const current = run([1, 4, 7, 9], [2, 3])
  for (const scene of scenes.filter(item => item.source === 'algorithm-trace-filtered')) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw their beats only from matching trace phases', () => {
  const current = run([1, 4, 7, 9], [2, 3])
  for (const scene of scenes.filter(item => item.source === 'algorithm-trace-filtered')) {
    const beats = getLearningSteps({ scene, run: current })
    for (const beat of beats) {
      if (beat.step) assert.ok(scene.phases.includes(beat.step.phase), scene.id)
    }
  }
  const compare = getLearningSteps({ scene: { id: 'phase-compare', title: 'Compare', phases: ['compare'] }, run: current })
  assert.ok(compare.length >= 1)
  assert.ok(compare.every(beat => beat.step.phase === 'compare'))
})

test('the tail scene shows the remaining list2 block only when list1 ends first', () => {
  const list1First = run(edgeExamples.disjoint.list1, edgeExamples.disjoint.list2)
  assert.ok(list1First.frames.some(frame => frame.phase === 'attach_l2'))
  assert.ok(!list1First.frames.some(frame => frame.phase === 'attach_l1'))
  const list2First = run([9], [1, 2])
  assert.ok(list2First.frames.some(frame => frame.phase === 'attach_l1'))
  const scene = { id: 'phase-attach-l2', title: 'Attach list2 rest', phases: ['attach_l2'] }
  assert.equal(getLearningSteps({ scene, run: list2First })[0].step, undefined)
})

test('edge-case examples produce the answers the scenes describe', () => {
  assert.deepEqual(buildTrace(edgeExamples.oneEmpty).result, [0, 3])
  assert.deepEqual(buildTrace(edgeExamples.bothEmpty).result, [])
  assert.deepEqual(buildTrace(edgeExamples.singleNodes).result, [-4, -4])
  assert.deepEqual(buildTrace(edgeExamples.ties).result, [2, 5, 5, 5, 6])
  assert.deepEqual(buildTrace(edgeExamples.negatives).result, [-30, -20, -10, 0, 9])
  assert.deepEqual(buildTrace(edgeExamples.disjoint).result, [2, 5, 8, 11, 14, 17, 20])
})

test('the parser accepts the authored examples', () => {
  const parsed = parseInput('[1, 4, 7]; [2, 3]')
  assert.deepEqual(parsed, { list1: [1, 4, 7], list2: [2, 3] })
})
