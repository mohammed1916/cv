import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = colors => ({ input: colors, ...buildTrace(colors) })
const EXPECTED = { single: false, runsOfTwo: false, alternating: false, bobAhead: false, longRun: true, maxLength: false }

test('every edge case has its own scene in the requirements stage', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edgeScenes = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 8, `only ${edgeScenes.length} edge-case scenes`)
  assert.ok(requirements.includes('removal-rule'))
})

test('every non-walkthrough scene produces a narrated beat', () => {
  const current = run('AABBBAAAB')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('edge examples produce the expected answers', () => {
  for (const [name, colors] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(colors).result, EXPECTED[name], name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run(edgeExamples.bobAhead)
  const phases = { 'count-moves': 'start', 'inspect-window': 'window', 'return-result': 'done' }
  for (const [id, phase] of Object.entries(phases)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    assert.ok(beats.every((beat, i) => beat.step === expected[i]), id)
  }
})

test('implementation scenes fall back to a text beat when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: { input: 'A', result: false, frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
