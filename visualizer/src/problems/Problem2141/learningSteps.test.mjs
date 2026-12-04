import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

test('guide stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('requirements hold one rule scene and eight edge-case scenes', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids[0], 'requirement-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('stage counts meet the contract', () => {
  assert.equal(stage('intuition').scenes.length >= 3, true)
  assert.equal(stage('alternatives').scenes.length >= 3, true)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('selection').scenes[0].id, 'chosen-strategy')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.equal(stage('implementation').scenes.length, 5)
})

test('every non-trace scene yields a narrated beat', () => {
  const current = run(edgeExamples.mixed)
  for (const scene of scenes) {
    if (scene.id.startsWith('implement-')) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('requirement edge-case scenes yield a beat even without a run', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: null })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('edge examples are authored, within limits, and give the expected answers', () => {
  const expected = { single: 4, shortage: 0, capped: 2, equal: 5, mixed: 5, large: 100000 }
  const entries = Object.entries(edgeExamples)
  assert.ok(entries.length <= 6)
  for (const [name, input] of entries) {
    assert.equal(buildTrace(input).result, expected[name], name)
  }
})

test('implementation scenes draw their beats from matching trace frames', () => {
  const current = run(edgeExamples.equal)
  const probe = getLearningSteps({ scene: { id: 'implement-probe', title: 'Probe' }, run: current })
  assert.ok(probe.length >= 1)
  assert.ok(probe.every(beat => beat.step.probe !== null))
  const feasible = getLearningSteps({ scene: { id: 'implement-feasible', title: 'Feasible' }, run: current })
  assert.ok(feasible.every(beat => beat.step.phase === 'feasible'))
  const done = getLearningSteps({ scene: { id: 'implement-done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('implementation scenes fall back to text when no frame matches', () => {
  const current = run(edgeExamples.single)
  const infeasible = getLearningSteps({ scene: { id: 'implement-infeasible', title: 'Infeasible' }, run: current })
  assert.equal(infeasible.length, 1)
  assert.equal(infeasible[0].step, undefined)
  assert.ok(infeasible[0].narration)
  const noRun = getLearningSteps({ scene: { id: 'implement-range', title: 'Range' }, run: null })
  assert.equal(noRun[0].step, undefined)
})
