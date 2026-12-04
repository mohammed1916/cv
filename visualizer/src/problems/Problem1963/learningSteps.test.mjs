import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, answerFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace({ s }) })

test('every requirement edge-case scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edges = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edges.length, 3, 'one scene per edge case')
  for (const scene of edges) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.alreadyBalanced) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields a beat with a title and narration', () => {
  const current = run('][][')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the frames of the matching phase', () => {
  const current = run('][[]')
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.equal(scan.length, current.input.s.length)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Result' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.result, current.result)
})

test('edge and rule examples produce the answers the scenes describe', () => {
  assert.equal(answerFor(edgeExamples.alreadyBalanced), 0)
  assert.equal(answerFor(edgeExamples.closersFirst), 2)
  assert.equal(answerFor(edgeExamples.reversedPair), 1)
  assert.equal(answerFor(edgeExamples.dip), 1)
  const closers = getLearningSteps({ scene: { id: 'edge-closers-first', title: 'Closers first' }, run: run(edgeExamples.closersFirst) })
  assert.ok(closers[0].narration.includes('Four unmatched closers need 2 swaps'))
  const balanced = getLearningSteps({ scene: { id: 'edge-already-balanced', title: 'Balanced' }, run: run(edgeExamples.alreadyBalanced) })
  assert.ok(balanced[0].narration.includes('The answer is 0 swaps'))
})

test('the authored edge examples are valid inputs for the parser', () => {
  for (const s of Object.values(edgeExamples)) assert.doesNotThrow(() => parseInput(s), s)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
