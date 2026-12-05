import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, roundsOf, getLearningSteps, EDGE_EXAMPLE } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = ({ s, k }) => ({ input: { s, k }, ...buildTrace({ s, k }) })

test('requirements stage has one rule scene and one scene per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'round-rule')
  for (const id of ['edge-short-unchanged', 'edge-exact-fit', 'edge-partial-group', 'edge-two-digit-sum', 'edge-leading-zero', 'edge-max-group', 'edge-min-group', 'edge-many-rounds']) {
    assert.ok(ids.includes(id), id)
  }
})

test('the stage counts match the required shape', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('authored edge examples produce the answers their scenes describe', () => {
  assert.equal(buildTrace(edgeExamples.shortUnchanged).result, '7')
  assert.equal(buildTrace(edgeExamples.exactFit).result, '4096')
  assert.equal(buildTrace(edgeExamples.partialGroup).result, '15')
  assert.deepEqual(roundsOf('12345', 2), ['12345', '375', '105', '15'])
  assert.equal(buildTrace(edgeExamples.twoDigitSum).result, '99')
  assert.deepEqual(roundsOf('9999', 2), ['9999', '1818', '99'])
  assert.equal(buildTrace(edgeExamples.leadingZero).result, '05')
  assert.equal(buildTrace(edgeExamples.maxGroup).result, '4545')
})

test('every edge-case scene points at an authored example', () => {
  for (const scene of stage('requirements').scenes.filter(s => s.id.startsWith('edge-'))) {
    assert.ok(EDGE_EXAMPLE[scene.id] in edgeExamples, scene.id)
  }
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run({ s: '80512', k: 3 })
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation scenes draw beats from the matching trace phase', () => {
  const current = run({ s: '12345', k: 2 })
  const sums = getLearningSteps({ scene: { id: 'sum-groups', title: 'Sum' }, run: current })
  assert.ok(sums.length > 0)
  assert.ok(sums.every(beat => beat.step.phase === 'group'))
  const merges = getLearningSteps({ scene: { id: 'merge-sums', title: 'Merge' }, run: current })
  assert.ok(merges.every(beat => beat.step.phase === 'merge'))
  assert.equal(merges.length, 3)
  const done = getLearningSteps({ scene: { id: 'return-answer', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('a short input gives a text beat for the round scenes', () => {
  const short = run(edgeExamples.shortUnchanged)
  const merges = getLearningSteps({ scene: { id: 'merge-sums', title: 'Merge' }, run: short })
  assert.equal(merges.length, 1)
  assert.equal(merges[0].step, undefined)
})
