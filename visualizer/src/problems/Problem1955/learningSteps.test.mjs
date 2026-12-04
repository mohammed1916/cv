import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => ({ input: { nums }, ...buildTrace({ nums }) })
const stage = id => guide.stages.find(s => s.id === id).scenes.map(s => s.id)

const EDGE_SCENES = stage('requirements')
const EXPECTED = {
  'edge-missing-middle': [edgeExamples.missingMiddle, 0],
  'edge-missing-first': [edgeExamples.missingFirst, 0],
  'edge-reverse-order': [edgeExamples.reverseOrder, 0],
  'edge-minimal-triple': [edgeExamples.minimal, 1],
  'edge-long-runs': [edgeExamples.longRuns, 63],
  'edge-interleaved': [edgeExamples.interleaved, 15],
}

// Brute force over subsets: the number of nonempty subsequences of the form 0+ 1+ 2+.
function brute(arr) {
  let count = 0
  for (let mask = 1; mask < 1 << arr.length; mask++) {
    const seq = arr.filter((_, i) => mask & (1 << i))
    if (seq.some((v, i) => i > 0 && v < seq[i - 1])) continue
    if ([0, 1, 2].every(v => seq.includes(v))) count++
  }
  return count
}

test('every requirement edge case has its own scene', () => {
  for (const id of ['edge-missing-middle', 'edge-missing-first', 'edge-reverse-order', 'edge-minimal-triple', 'edge-long-runs', 'edge-interleaved', 'edge-single-value', 'edge-rejected-input']) {
    assert.ok(EDGE_SCENES.includes(id), id)
  }
  assert.ok(EDGE_SCENES.length >= 8)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of EDGE_SCENES) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: run([0, 1, 2]) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
  }
})

test('every non-trace scene yields at least one beat', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id === 'scan' || scene.id === 'done') continue
    const beats = getLearningSteps({ scene, run: run([0, 1, 2]) })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const current = run([0, 0, 1, 2, 2])
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.equal(scan.length, 5)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Done' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.ok(done[0].narration.includes(String(current.result)))
})

test('edge examples produce the answers their scenes describe', () => {
  for (const [id, [nums, expected]] of Object.entries(EXPECTED)) {
    assert.equal(buildTrace({ nums }).result, expected, id)
    assert.equal(brute(nums), expected, `brute ${id}`)
    const beat = getLearningSteps({ scene: { id, title: id }, run: run(nums) })[0]
    assert.ok(beat.narration.includes(`the answer is ${expected}.`), id)
  }
})

test('single value and rejected input are described correctly', () => {
  assert.equal(buildTrace({ nums: [2] }).result, 0)
  assert.throws(() => parseInput('[]'))
  assert.throws(() => parseInput('[3]'))
})

test('examples stay within the six authored inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
