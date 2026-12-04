import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeExpectations, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })

const sample = run({ board: [' # ', ' a ', '# #'], word: 'ab' })

test('every requirement scene, including each edge case, yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  const edgeScenes = requirements.filter(scene => scene.id.startsWith('edge-'))
  assert.ok(edgeScenes.length >= 8, 'at least 8 edge-case scenes')
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('trace-')) continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples are authored, limited in number, and produce the expected answers', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [key, example] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(example)), key)
  }
  for (const [sceneId, { key, result }] of Object.entries(edgeExpectations)) {
    assert.equal(buildTrace(edgeExamples[key]).result, result, sceneId)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ board: [' # ', ' a ', '# #'], word: 'ab' })
  const starts = getLearningSteps({ scene: { id: 'trace-start', title: 'Open runs' }, run: current })
  assert.ok(starts.length >= 1 && starts.every(beat => beat.step.phase === 'start'))
  const tests = getLearningSteps({ scene: { id: 'trace-run', title: 'Test a run' }, run: current })
  assert.ok(tests.length >= 1 && tests.every(beat => beat.step.phase === 'run'))
  const done = getLearningSteps({ scene: { id: 'trace-done', title: 'Return' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
})

test('a board with no open run falls back to a text beat for the run scene', () => {
  const blocked = run({ board: ['##', '##'], word: 'a' })
  const beats = getLearningSteps({ scene: { id: 'trace-run', title: 'Test a run' }, run: blocked })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
