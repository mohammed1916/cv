import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(parseInput(JSON.stringify(input))) })
const current = run({ s: 'cczazcc', limit: 3 })

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every edge-case scene has an authored example and the expected answer', () => {
  const expected = {
    single: 'zz', limitOne: 'zya', exactLimit: 'bbaa',
    noSeparator: 'bbaa', separator: 'eecea', largeLimit: 'ba',
  }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [key, example] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(parseInput(JSON.stringify(example))).result, expected[key], key)
  }
  for (const [sceneId, key] of Object.entries(EDGE_SCENES)) {
    const beats = getLearningSteps({ scene: { id: sceneId, title: sceneId }, run: current })
    const answer = buildTrace(parseInput(JSON.stringify(edgeExamples[key]))).result
    assert.ok(beats[0].narration.includes(answer), sceneId)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const write = getLearningSteps({ scene: { id: 'write-run', title: 'Write' }, run: current })
  assert.ok(write.length >= 1)
  assert.ok(write.every(beat => beat.step.phase === 'take'))
  const count = getLearningSteps({ scene: { id: 'count-letters', title: 'Count' }, run: current })
  assert.ok(count.every(beat => beat.step.phase === 'start'))
  assert.equal(count.length, 1)
})

test('separator scene falls back to text when the trace has no separator', () => {
  const noSep = run(edgeExamples.single)
  const beats = getLearningSteps({ scene: { id: 'write-separator', title: 'Write separator' }, run: noSep })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration)
})

test('guided scenes cover the required stage counts', () => {
  const byStage = Object.fromEntries(guide.stages.map(stage => [stage.id, stage.scenes ?? []]))
  assert.equal(byStage.problem.length, 2)
  assert.equal(byStage.intuition.length >= 3, true)
  assert.equal(byStage.alternatives.length >= 3, true)
  assert.deepEqual(byStage.selection.map(scene => scene.id), ['chosen-strategy'])
  assert.equal(byStage.implementation.length, 4)
  assert.equal(guide.stages.find(stage => stage.id === 'walkthrough').source, 'algorithm-trace')
  assert.equal(scenes.length, 2 + 9 + 3 + 3 + 1 + 4)
})
