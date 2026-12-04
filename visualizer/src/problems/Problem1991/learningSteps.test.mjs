import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, balancedIndices, leftmostBalance, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => buildTrace(nums)

test('every requirement edge case has its own scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  for (const id of ['edge-singleton', 'edge-multiple-balances', 'edge-no-balance', 'edge-all-zeros', 'edge-last-index', 'edge-negatives', 'edge-empty-input', 'edge-value-limits']) {
    assert.ok(requirements.includes(id), id)
  }
})

test('every requirement edge scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run(edgeExamples.singleton) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields a narrated beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: run([1, 2, 1]) })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const current = run(parseInput('[-2,5,-3,0,0]'))
  for (const phase of ['start', 'check', 'advance', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    assert.ok(beats.length >= 1, phase)
    assert.ok(beats.every(beat => beat.step.phase === phase), phase)
    assert.equal(beats.length, current.frames.filter(frame => frame.phase === phase).length, phase)
  }
})

test('examples produce the answers the edge scenes describe', () => {
  assert.equal(leftmostBalance(edgeExamples.singleton), 0)
  assert.equal(leftmostBalance(edgeExamples.multipleBalances), 3)
  assert.deepEqual(balancedIndices(edgeExamples.multipleBalances), [3, 4])
  assert.equal(leftmostBalance(edgeExamples.noBalance), -1)
  assert.equal(leftmostBalance(edgeExamples.allZeros), 0)
  assert.equal(leftmostBalance(edgeExamples.lastIndex), 2)
  assert.equal(leftmostBalance(edgeExamples.negatives), 1)
})

test('the trace agrees with the explicit-sum examples', () => {
  for (const nums of Object.values(edgeExamples)) {
    assert.equal(buildTrace(nums).result, leftmostBalance(nums), JSON.stringify(nums))
  }
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
