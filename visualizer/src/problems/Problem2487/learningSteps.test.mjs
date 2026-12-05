import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, survivors, getLearningSteps } from './learningSteps.js'

const story = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guide = story.guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = values => ({ input: { values }, ...buildTrace({ values }) })

test('storyGuide keeps its legacy keys', () => {
  for (const key of ['number', 'title', 'goal', 'strategy', 'phases', 'phasePurposes', 'edgeCases', 'checks', 'inputRules', 'verification']) {
    assert.ok(key in story, key)
  }
})

test('stage scene counts match the guided contract', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own scene in the requirements stage', () => {
  const edges = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges.map(scene => scene.id)).size, 8)
})

test('edgeExamples holds six authored inputs that produce the expected survivors', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  assert.deepEqual(survivors(edgeExamples.single), [7])
  assert.deepEqual(survivors(edgeExamples.equal), [3, 3, 3])
  assert.deepEqual(survivors(edgeExamples.descending), [9, 6, 4, 2])
  assert.deepEqual(survivors(edgeExamples.increasing), [8])
  assert.deepEqual(survivors(edgeExamples.repeatedMaximum), [8, 8, 5])
  assert.deepEqual(survivors(edgeExamples.mixed), [6, 4])
})

test('survivors agrees with the trace result for every edge example', () => {
  for (const values of Object.values(edgeExamples)) {
    assert.deepEqual(buildTrace({ values }).result, survivors(values), JSON.stringify(values))
  }
})

test('every non-trace scene yields narrated beats for the current run', () => {
  const current = run([4, 9, 1, 7, 2])
  for (const scene of scenes) {
    if (scene.id === 'walkthrough') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([4, 9, 1, 7, 2])
  const push = getLearningSteps({ scene: { id: 'push-survivor', title: 'Push' }, run: current })
  assert.ok(push.length >= 1)
  assert.ok(push.every(beat => beat.step.phase === 'scan' && beat.step.removed.length === 0))
  const pop = getLearningSteps({ scene: { id: 'pop-smaller', title: 'Pop' }, run: current })
  assert.ok(pop.every(beat => beat.step.phase === 'scan' && beat.step.removed.length > 0))
  assert.ok(pop.length >= 1)
  const done = getLearningSteps({ scene: { id: 'return-survivors', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('pop-smaller falls back to a text beat when no value removes anything', () => {
  const beats = getLearningSteps({ scene: { id: 'pop-smaller', title: 'Pop' }, run: run(edgeExamples.increasing.slice(0, 1)) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('parseInput rejects a list outside the stated limits', () => {
  assert.throws(() => parseInput('{"values":[]}'))
  assert.throws(() => parseInput('{"values":[21]}'))
  assert.deepEqual(parseInput('{"values":[7]}').values, [7])
})
