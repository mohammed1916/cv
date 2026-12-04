import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const run = n => ({ input: parseInput(String(n)), ...buildTrace(parseInput(String(n))) })
const brute = n => {
  // Independent check: exact BigInt product of the two powers, reduced once at the end.
  const exact = 5n ** BigInt(Math.ceil(n / 2)) * 4n ** BigInt(Math.floor(n / 2))
  return Number(exact % 1000000007n)
}
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const EDGE_SCENES = stage('requirements').scenes.map(scene => scene.id)

test('requirements stage has eight edge scenes, each its own scene', () => {
  assert.equal(EDGE_SCENES.length, 8)
  assert.equal(new Set(EDGE_SCENES).size, 8)
  for (const id of EDGE_SCENES) assert.match(id, /^edge-/)
})

test('every requirement edge scene yields a narrated beat', () => {
  for (const id of EDGE_SCENES) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: run(edgeExamples.odd) })
    assert.equal(beats.length, 1, id)
    assert.ok(beats[0].narration.length > 0, id)
    const count = sentences(beats[0].narration)
    assert.ok(count >= 2 && count <= 4, `${id} has ${count} sentences`)
  }
})

test('implementation beats come from frames with the matching phase', () => {
  const current = run(edgeExamples.largest)
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.equal(beat.step.phase, scene.id)
      assert.ok(current.frames.includes(beat.step), scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('edge examples are authored, few, and produce the answers the scenes describe', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
  assert.equal(buildTrace({ n: edgeExamples.minimum }).result, 5)
  assert.equal(buildTrace({ n: edgeExamples.twoPositions }).result, 20)
  assert.equal(buildTrace({ n: edgeExamples.odd }).result, 100)
  assert.equal(buildTrace({ n: edgeExamples.equal }).result, 8000)
  for (const n of [edgeExamples.modulus, edgeExamples.largest]) {
    assert.equal(buildTrace({ n }).result, brute(n), `n=${n}`)
  }
  const narrated = {
    'edge-minimum': '5.',
    'edge-two-positions': '20.',
    'edge-odd-length': '100.',
    'edge-equal-parity': '8000.',
  }
  for (const [id, answer] of Object.entries(narrated)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(answer), `${id} should mention ${answer}`)
  }
})

test('rejected lengths are rejected by the parser the scenes describe', () => {
  assert.throws(() => parseInput('0'))
  assert.throws(() => parseInput('41'))
})

test('every non-walkthrough scene yields one to four sentences per beat', () => {
  const scenes = guide.stages.filter(s => s.source !== 'algorithm-trace').flatMap(s => s.scenes)
  const current = run(edgeExamples.equal)
  for (const scene of scenes) {
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
  // Implementation scenes need a trace; every other scene must still narrate without one.
  for (const scene of scenes.filter(s => !['even', 'odd', 'done'].includes(s.id))) assert.ok(getLearningSteps({ scene, run: null }).length >= 1, scene.id)
})
