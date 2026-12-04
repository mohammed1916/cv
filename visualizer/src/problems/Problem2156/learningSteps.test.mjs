import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const current = run({ s: 'abcabc', power: 2, modulo: 1000, k: 3, hashValue: 0 })

test('the requirements stage has one rule scene and eight edge-case scenes', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements.length, 9)
  assert.equal(requirements[0], 'hash-rule')
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('authored edge examples give the expected answers from buildTrace', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace(edgeExamples.single).result, 'q')
  assert.equal(buildTrace(edgeExamples.wholeString).result, 'abc')
  assert.equal(buildTrace(edgeExamples.everyWindow).result, 'ab')
  assert.equal(buildTrace(edgeExamples.leftmost).result, 'xy')
  assert.equal(buildTrace(edgeExamples.middle).result, 'cd')
  assert.equal(buildTrace(edgeExamples.wrap).result, 'zz')
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const phases = { 'phase-start': 'start', 'phase-roll': 'roll', 'phase-match': 'match', 'phase-done': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const drawn = beats.filter(beat => beat.step)
    if (drawn.length) assert.ok(drawn.every(beat => beat.step.phase === phase), id)
    else assert.equal(phase, 'match', id)
  }
  const rolls = getLearningSteps({ scene: { id: 'phase-roll', title: 'Roll' }, run: current })
  assert.equal(rolls.length, current.frames.filter(frame => frame.phase === 'roll').length)
})

test('the match scene falls back to text when no window matches', () => {
  const miss = run({ s: 'abcdef', power: 2, modulo: 7, k: 3, hashValue: 6 })
  const beats = getLearningSteps({ scene: { id: 'phase-match', title: 'Match' }, run: miss })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})
