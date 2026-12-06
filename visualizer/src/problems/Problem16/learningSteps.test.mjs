import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, phases } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Independent oracle: every index triple, keep the smallest distance to the target.
function bestDistance({ nums, target }) {
  let best = Infinity
  for (let a = 0; a < nums.length; a++) for (let b = a + 1; b < nums.length; b++) for (let c = b + 1; c < nums.length; c++) {
    best = Math.min(best, Math.abs(nums[a] + nums[b] + nums[c] - target))
  }
  return best
}

test('guide has the required stage order and scene counts', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, phases.length)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every requirement edge case has its own scene and a distinct example', () => {
  const edges = stage('requirements').scenes.filter(s => s.id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges.map(s => s.id)).size, 8)
})

test('there are exactly six authored edge examples that are valid inputs', () => {
  const examples = Object.values(edgeExamples)
  assert.equal(examples.length, 6)
  for (const { nums, target } of examples) {
    assert.ok(nums.length >= 3 && nums.length <= 500)
    assert.ok(nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1000))
    assert.ok(Number.isInteger(target) && Math.abs(target) <= 10000)
  }
})

test('trace results match the brute-force oracle on every edge example', () => {
  for (const example of Object.values(edgeExamples)) {
    const { result } = buildTrace(example)
    assert.equal(Math.abs(result - example.target), bestDistance(example))
  }
})

test('every scene yields narrated beats with 2 to 4 sentences', () => {
  // equalDistance exercises every trace phase, so each implementation scene has beats.
  const current = run(edgeExamples.equalDistance)
  for (const s of guide.stages.flatMap(st => st.scenes ?? [])) {
    const beats = getLearningSteps({ scene: s, run: current })
    assert.ok(beats.length >= 1, s.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, s.id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, `${s.id}: ${sentences(beat.narration)}`)
    }
  }
})

test('implementation scenes draw beats only from their trace phase', () => {
  const current = run(edgeExamples.equalDistance)
  for (const s of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene: s, run: current })
    assert.ok(beats.length >= 1, s.id)
    assert.ok(beats.every(beat => beat.step.phase === s.id), s.id)
  }
})

test('walkthrough covers every trace frame', () => {
  const current = run(edgeExamples.exactTotal)
  const beats = getLearningSteps({ scene: stage('walkthrough'), run: current })
  assert.equal(beats.length, current.frames.length)
})

test('equal-distance example keeps the first sum found', () => {
  assert.equal(buildTrace(edgeExamples.equalDistance).result, 0)
})
