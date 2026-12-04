import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => buildTrace(s)

test('every requirement edge case has its own scene that yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.length >= 8)
  for (const scene of requirements) {
    assert.match(scene.id, /^edge-/)
    const beats = getLearningSteps({ scene, run: run(edgeExamples.nonContiguous) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-walkthrough scene yields a narrated beat', () => {
  const current = run('abcba')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the frames of the matching phase', () => {
  const current = run('abcba')
  for (const id of ['start', 'measure', 'done']) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step.phase === id), id)
  }
  const measure = getLearningSteps({ scene: { id: 'measure', title: 'Measure' }, run: current })
  assert.equal(measure.length, current.frames.filter(frame => frame.phase === 'measure').length)
})

test('the split scene falls back to the trace phase when no frame carries that phase', () => {
  const beats = getLearningSteps({ scene: { id: 'split', title: 'Split' }, run: run('abcba') })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
})

test('authored examples produce the answers the scenes describe', () => {
  assert.equal(run(edgeExamples.twoLetters).result, 1)
  assert.equal(run(edgeExamples.repeatPair).result, 1)
  assert.equal(run(edgeExamples.allEqual).result, 4)
  assert.equal(run(edgeExamples.nonContiguous).result, 6)
  assert.equal(run(edgeExamples.disjoint).result, 4)
  assert.equal(run(edgeExamples.distinct).result, 1)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('the input check rejects strings outside the scene limits', () => {
  assert.throws(() => parseInput('{"s":"a"}'))
  assert.throws(() => parseInput('{"s":"AB"}'))
  assert.throws(() => parseInput('{"s":"abcdefghijklm"}'))
  assert.equal(parseInput('{"s":"ab"}'), 'ab')
})
