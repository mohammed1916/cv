import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeExampleFor, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = nums => buildTrace(parseInput(JSON.stringify(nums)))
const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b))
const oracle = nums => gcd(Math.min(...nums), Math.max(...nums))

test('every edge case has its own requirement scene', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirements.length >= 8)
  assert.equal(new Set(requirements).size, requirements.length)
  for (const id of requirements) assert.ok(edgeExampleFor[id], id)
})

test('every requirement edge scene yields a narrated beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run([3, 3]) })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('every non-trace scene yields a beat', () => {
  const current = run([4, 6, 8])
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id === 'start' || scene.id === 'scan' || scene.id === 'euclid' || scene.id === 'done') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run([8, 20, 4, 12, 16])
  for (const phase of ['start', 'scan', 'euclid', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((beat, i) => assert.equal(beat.step, expected[i]))
  }
})

test('authored examples are at most six and produce the answers their scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  for (const nums of Object.values(edgeExamples)) assert.equal(run(nums).result, oracle(nums))
  assert.equal(run(edgeExamples.coprime).result, 1)
  assert.equal(run(edgeExamples.equal).result, 9)
  assert.equal(run(edgeExamples.oneMinimum).result, 1)
  assert.equal(run(edgeExamples.twoValues).result, 1)
  assert.equal(run(edgeExamples.middle).result, 4)
  assert.equal(run(edgeExamples.repeatedMinimum).result, 6)
})

test('edge narration states the answer its example produces', () => {
  const answers = { 'edge-coprime': 1, 'edge-equal': 9, 'edge-one-minimum': 1, 'edge-two-values': 1, 'edge-middle-extremes': 4, 'edge-repeated-minimum': 6, 'edge-divides': 6, 'edge-upper-bound': 1 }
  for (const [id, answer] of Object.entries(answers)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(`${answer}`), id)
  }
})
