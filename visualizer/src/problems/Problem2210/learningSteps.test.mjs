import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, judge, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace(parseInput(JSON.stringify(nums))) })

test('requirements stage has one rule and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  assert.equal(requirements.filter(scene => scene.id.startsWith('edge-')).length, 8)
})

test('intuition and alternatives meet their minimum scene counts', () => {
  assert.ok(guide.stages.find(stage => stage.id === 'intuition').scenes.length >= 3)
  assert.ok(guide.stages.find(stage => stage.id === 'alternatives').scenes.length >= 3)
  assert.equal(guide.stages.find(stage => stage.id === 'selection').scenes.length, 1)
})

test('implementation scenes map one-to-one to trace phases', () => {
  const impl = guide.stages.find(stage => stage.id === 'implementation')
  assert.equal(impl.source, 'algorithm-trace-filtered')
  assert.deepEqual(impl.scenes.map(scene => scene.phase), ['compact', 'check', 'done'])
})

test('every non-walkthrough scene yields a narrated beat', () => {
  const current = run([2, 2, 5, 5, 3])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples produce the answers their scenes describe', () => {
  const count = nums => judge(nums).count
  assert.equal(count(edgeExamples.constantPlateau), 0)
  assert.equal(count(edgeExamples.monotone), 0)
  assert.equal(count(edgeExamples.oneHill), 1)
  assert.equal(count(edgeExamples.oneValley), 1)
  assert.equal(count(edgeExamples.shortest), 1)
  assert.equal(count(edgeExamples.zigzag), 3)
  assert.equal(buildTrace(parseInput(JSON.stringify(edgeExamples.zigzag))).result, 3)
})

test('implementation beats come from their own trace phase', () => {
  const current = run([2, 2, 5, 5, 3])
  const check = getLearningSteps({ scene: { id: 'check', title: 'Check' }, run: current })
  assert.ok(check.every(beat => beat.step.phase === 'check'))
  assert.ok(check.length >= 1)
  const compact = getLearningSteps({ scene: { id: 'compact', title: 'Compact' }, run: current })
  assert.ok(compact.every(beat => beat.step.phase === 'compact'))
})

test('input with no interior plateau shows the no-check beat', () => {
  const beats = getLearningSteps({ scene: { id: 'check', title: 'Check' }, run: run([1, 1, 2]) })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
