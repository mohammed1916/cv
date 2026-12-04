import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = arr => ({ input: { arr }, ...buildTrace({ arr }) })
// Independent check: direct sum of distances to same-value positions.
const brute = arr => arr.map((v, i) => arr.reduce((sum, w, j) => sum + (w === v && j !== i ? Math.abs(i - j) : 0), 0))

test('the requirements stage has a rule scene and one scene per edge case', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.includes('interval-rule'))
  assert.equal(Object.keys(EDGE_CASES).length, 8)
  for (const id of Object.keys(EDGE_CASES)) assert.ok(requirements.includes(id), id)
})

test('every non-trace scene yields at least one narrated beat', () => {
  const current = run([3, 5, 3, 6, 5, 5])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('edge examples are valid inputs and give the expected answers', () => {
  const expected = {
    single: [0], distinct: [0, 0, 0], allEqual: [3, 2, 3], pair: [1, 1], ends: [4, 3, 2, 3, 4], mixed: [2, 7, 2, 0, 4, 5],
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const [name, arr] of Object.entries(edgeExamples)) {
    assert.deepEqual(parseInput(JSON.stringify(arr)).arr, arr, name)
    assert.deepEqual(buildTrace({ arr }).result, expected[name], name)
    assert.deepEqual(brute(arr), expected[name], name)
  }
})

test('the maximum-length edge case matches the parser limits', () => {
  assert.equal(parseInput(JSON.stringify(Array(30).fill(1))).arr.length, 30)
  assert.throws(() => parseInput(JSON.stringify(Array(31).fill(1))))
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run([3, 5, 3, 6, 5, 5])
  const groups = getLearningSteps({ scene: { id: 'build-groups', title: 'Group' }, run: current })
  assert.ok(groups.length >= 1 && groups.every(beat => beat.step.phase === 'group'))
  const sweep = getLearningSteps({ scene: { id: 'sweep-groups', title: 'Sweep' }, run: current })
  assert.equal(sweep.length, current.frames.filter(frame => frame.phase === 'sweep').length)
  assert.ok(sweep.every(beat => beat.step.phase === 'sweep' && beat.narration.includes(beat.step.message)))
  const result = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(result.length, 1)
  assert.deepEqual(result[0].step.result, current.result)
})

test('implementation scenes fall back to text when no frame matches', () => {
  const beats = getLearningSteps({ scene: { id: 'sweep-groups', title: 'Sweep' }, run: { frames: [] } })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})
