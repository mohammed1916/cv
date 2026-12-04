import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace({ s }) })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run('abab') })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].title && beats[0].narration, scene.id)
  }
})

test('every non-walkthrough scene yields at least one narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run('aabb') })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples give the expected answers through buildTrace', () => {
  const expected = { singleA: true, singleB: true, allA: true, abab: false, ba: false, aab: true }
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [key, answer] of Object.entries(expected)) {
    assert.equal(buildTrace({ s: edgeExamples[key] }).result, answer, key)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('aba')
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.ok(scan.length > 0 && scan.every(beat => beat.step.phase === 'scan'))
  const seen = getLearningSteps({ scene: { id: 'seen', title: 'Seen' }, run: current })
  assert.ok(seen.every(beat => beat.step.phase === 'seen'))
  const fail = getLearningSteps({ scene: { id: 'fail', title: 'Fail' }, run: current })
  assert.equal(fail.length, 1)
  assert.equal(fail[0].step.phase, 'fail')
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done[0].step.phase, 'done')
})

test('a fail scene without a matching frame falls back to text', () => {
  const beats = getLearningSteps({ scene: { id: 'fail', title: 'Fail' }, run: run('aabb') })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
