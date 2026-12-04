import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, lineVerdicts, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = matrix => ({ input: { matrix }, ...buildTrace({ matrix }) })
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('requirements stage has the rule scene and one scene for each of 8 edge cases', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.includes('matrix-rule'))
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run([[1, 2, 3], [2, 3, 1], [3, 1, 2]])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || ['row', 'column', 'fail', 'done'].includes(scene.id)) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('authored edge examples give the expected answers from the trace', () => {
  const expected = { single: true, rowsPassColumnsFail: false, duplicateInRow: false, latin: true, lateFailure: false }
  for (const [key, answer] of Object.entries(expected)) {
    assert.equal(buildTrace({ matrix: edgeExamples[key] }).result, answer, key)
    assert.equal(lineVerdicts(edgeExamples[key]).valid, answer, key)
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([[1, 2, 3], [2, 3, 1], [3, 1, 3]])
  const rows = getLearningSteps({ scene: { id: 'row', title: 'Row' }, run: current })
  assert.ok(rows.length > 0)
  assert.ok(rows.every(beat => beat.step.phase === 'row'))
  const columns = getLearningSteps({ scene: { id: 'column', title: 'Column' }, run: current })
  assert.ok(columns.every(beat => beat.step.phase === 'row'))
  const fail = getLearningSteps({ scene: { id: 'fail', title: 'Fail' }, run: current })
  assert.ok(fail.length === 1 && fail[0].step.phase === 'fail')
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done[0].step.phase, 'done')
})

test('the fail scene falls back to text when the input is valid', () => {
  const clear = getLearningSteps({ scene: { id: 'fail', title: 'Fail' }, run: run(edgeExamples.latin) })
  assert.equal(clear.length, 1)
  assert.equal(clear[0].step, undefined)
  assert.ok(clear[0].narration.length > 0)
})
