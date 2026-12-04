import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, exampleFor } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sample = run({ fruits: [[1, 2], [3, 5], [8, 1], [12, 4]], startPos: 4, k: 6 })

test('the requirements stage has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'fruit-rule')
  for (const id of ['edge-zero-steps', 'edge-single-location', 'edge-one-side', 'edge-out-of-reach',
    'edge-turn-once', 'edge-start-without-fruit', 'edge-same-distance', 'edge-whole-line']) assert.ok(ids.includes(id), id)
})

test('stage counts match the guided tutorial contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('selection').scenes[0].id, 'chosen-strategy')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('each requirement scene yields a beat with its own narration', () => {
  for (const scene of stage('requirements').scenes) {
    const [beat] = getLearningSteps({ scene, run: sample })
    assert.ok(beat, scene.id)
    assert.ok(beat.narration.length > 20, scene.id)
  }
})

test('edge examples are authored, within the limit, and give the expected answers', () => {
  const examples = Object.values(edgeExamples)
  assert.ok(examples.length <= 6)
  assert.equal(buildTrace(edgeExamples.zeroSteps).result, 6)
  assert.equal(buildTrace(edgeExamples.oneSide).result, 7)
  assert.equal(buildTrace(edgeExamples.outOfReach).result, 0)
  assert.equal(buildTrace(edgeExamples.turnOnce).result, 7)
  assert.equal(buildTrace(edgeExamples.sameDistance).result, 5)
  assert.equal(buildTrace(edgeExamples.wholeLine).result, 6)
})

test('each edge scene states the answer of its own example', () => {
  for (const scene of stage('requirements').scenes.slice(1)) {
    const example = exampleFor(scene.id)
    assert.ok(example, scene.id)
    const [beat] = getLearningSteps({ scene, run: sample })
    assert.ok(beat.narration.includes(`the answer is ${buildTrace(example).result}`), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phases = {
    'prefix-sums': 'start', 'extend-right': 'expand', 'record-total': 'record', 'drop-left': 'shift', 'return-best': 'done',
  }
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    if (beats[0].step) assert.ok(beats.every(beat => beat.step.phase === phases[scene.id]), scene.id)
  }
  const extend = getLearningSteps({ scene: { id: 'extend-right', title: 'Extend' }, run: sample })
  assert.ok(extend.some(beat => beat.step?.phase === 'expand'))
  const done = getLearningSteps({ scene: { id: 'return-best', title: 'Return' }, run: sample })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.best, sample.result)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'record-total', title: 'Record' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
