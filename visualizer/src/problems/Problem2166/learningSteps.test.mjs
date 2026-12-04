import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const runOf = spec => buildTrace(parseInput(JSON.stringify(spec)))
const current = runOf(edgeExamples.fixAfterFlip)

test('every requirement scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 9)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('each of the eight edge cases has its own scene', () => {
  const ids = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('every non-walkthrough scene yields at least one beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const expectedPhase = { 'init-bits': 'start', 'apply-operation': 'op', 'return-results': 'done' }
  for (const [id, phase] of Object.entries(expectedPhase)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  const ops = getLearningSteps({ scene: { id: 'apply-operation', title: 'Apply' }, run: current })
  assert.equal(ops.length, current.input.ops.length)
})

test('edge examples give the expected answers', () => {
  assert.deepEqual(runOf(edgeExamples.single).result, [false, null, true, null, false])
  assert.deepEqual(runOf(edgeExamples.twoFlips).result, [null, null, null, '010'])
  assert.deepEqual(runOf(edgeExamples.repeatFix).result, [null, null, 1])
  assert.deepEqual(runOf(edgeExamples.unfixEmpty).result, [null, 0, false])
  assert.deepEqual(runOf(edgeExamples.flipEmpty).result, [null, 4, '1111'])
  assert.deepEqual(runOf(edgeExamples.fixAfterFlip).result, [null, null, null, 3, '0111'])
})

test('the number of authored examples stays within the limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
