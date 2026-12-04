import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps, EDGE_INPUT, IMPLEMENTATION_PHASE } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = s => buildTrace(s)

test('every edge case in the legacy list has its own requirement scene', () => {
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  const edgeScenes = requirements.filter(id => id.startsWith('edge-'))
  const legacy = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).edgeCases
  assert.ok(edgeScenes.length >= 8)
  assert.equal(edgeScenes.length, legacy.length)
  for (const id of edgeScenes) assert.ok(EDGE_INPUT[id], `${id} has an authored example`)
  assert.ok(requirements.includes('convert-rule'))
})

test('every requirement scene yields a narrated beat', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: run('XOXXO') })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run('XOXXO') })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration), scene.id)
  }
})

test('edge-case examples produce the answers the scenes describe', () => {
  const expected = { allOConverted: 0, finalShifted: 1, singleX: 1, windowConvertsO: 2, loneAfterBlock: 2, longRun: 2 }
  for (const [name, answer] of Object.entries(expected)) {
    assert.equal(run(edgeExamples[name]).result, answer, name)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('the run-length shortcut is rejected by a real counterexample', () => {
  // Two runs of length one, but a single window covers both X characters around the O.
  assert.equal(run('XOX').result, 1)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('XOXXO')
  for (const [id, phase] of Object.entries(IMPLEMENTATION_PHASE)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      assert.equal(beat.step.phase, phase, id)
      assert.ok(current.frames.includes(beat.step), id)
    }
  }
  const windows = getLearningSteps({ scene: { id: 'convert-window', title: 'Window' }, run: current })
  assert.equal(windows.length, 2)
})

test('implementation scene without a matching frame returns a text fallback beat', () => {
  const beats = getLearningSteps({ scene: { id: 'convert-window', title: 'Window' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})
