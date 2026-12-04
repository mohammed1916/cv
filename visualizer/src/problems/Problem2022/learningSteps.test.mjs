import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const runOf = input => ({ input, ...buildTrace(input) })

test('every requirement scene, including at least eight edge cases, yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.ok(requirements.filter(scene => scene.id.startsWith('edge-')).length >= 8)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: runOf(edgeExamples.tall) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('every non-walkthrough scene yields at least one beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: runOf(edgeExamples.wide) })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('authored edge examples produce the expected answers', () => {
  const expected = {
    oneCell: [[7]],
    singleRow: [[3, 1, 4]],
    singleColumn: [[2], [8], [5], [6]],
    mismatch: [],
    tall: [[9, 8], [7, 6], [5, 4]],
    wide: [[100000, 2, 9], [40, 1, 3]],
  }
  assert.deepEqual(Object.keys(edgeExamples).sort(), Object.keys(expected).sort())
  for (const [key, input] of Object.entries(edgeExamples)) {
    assert.deepEqual(buildTrace(input).result, expected[key], key)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = runOf(edgeExamples.tall)
  const check = getLearningSteps({ scene: { id: 'check-size', title: 'Check' }, run: current })
  assert.ok(check.length >= 1 && check.every(beat => beat.step.phase === 'start'))
  const cut = getLearningSteps({ scene: { id: 'cut-row', title: 'Cut' }, run: current })
  assert.equal(cut.length, edgeExamples.tall.m)
  assert.ok(cut.every(beat => beat.step.phase === 'row'))
  const done = getLearningSteps({ scene: { id: 'return-result', title: 'Return' }, run: current })
  assert.ok(done.every(beat => beat.step.phase === 'done'))
})

test('a mismatched size gives a text fallback for the row-cutting scene', () => {
  const mismatch = runOf(edgeExamples.mismatch)
  const cut = getLearningSteps({ scene: { id: 'cut-row', title: 'Cut' }, run: mismatch })
  assert.equal(cut.length, 1)
  assert.equal(cut[0].step, undefined)
  assert.ok(cut[0].narration.length > 0)
})
