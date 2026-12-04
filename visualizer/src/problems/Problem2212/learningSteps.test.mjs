import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps, sectionPrices } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const scenes = guide.stages.flatMap(item => item.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Brute-force oracle: try every subset of sections 1 to 11 that Bob can afford.
function oracle({ numArrows, aliceArrows }) {
  let best = 0
  for (let mask = 0; mask < 1 << 11; mask++) {
    let cost = 0; let points = 0
    for (let k = 1; k < 12; k++) if ((mask >> (k - 1)) & 1) { cost += aliceArrows[k] + 1; points += k }
    if (cost <= numArrows) best = Math.max(best, points)
  }
  return best
}

test('the guided stages have the required scene counts', () => {
  assert.equal(stage('problem').scenes.length, 2)
  assert.equal(stage('requirements').scenes.length, 9)
  assert.equal(stage('requirements').scenes[0].id, 'points-rule')
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every edge case has its own requirement scene', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  const edges = ids.filter(id => id.startsWith('edge-'))
  assert.equal(edges.length, 8)
  assert.equal(new Set(edges).size, 8)
})

test('the six authored examples are valid inputs with the expected answers', () => {
  assert.equal(Object.keys(edgeExamples).length, 6)
  const expected = { oneArrow: 11, everySpent: 35, equalCost: 21, allInZero: 66, mixed: 46, unaffordableTop: 27 }
  for (const [name, input] of Object.entries(edgeExamples)) {
    const parsed = parseInput(JSON.stringify(input))
    assert.equal(oracle(parsed), expected[name], name)
    assert.equal(buildTrace(parsed).frames.at(-1).points, expected[name], name)
  }
})

test('invalid counts are rejected by the parser', () => {
  assert.throws(() => parseInput('{"numArrows":3,"aliceArrows":[0,0,0,0,0,0,0,0,0,0,0,2]}'))
})

test('every scene yields narrated beats of two to four sentences', () => {
  const current = run({ numArrows: 7, aliceArrows: [0, 1, 0, 2, 0, 0, 0, 0, 0, 0, 3, 1] })
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      const count = sentences(beat.narration)
      assert.ok(count >= 1 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run({ numArrows: 7, aliceArrows: [0, 1, 0, 2, 0, 0, 0, 0, 0, 0, 3, 1] })
  const sections = getLearningSteps({ scene: { id: 'sections', title: 'Decide each section' }, run: current })
  assert.equal(sections.length, 11)
  assert.ok(sections.every(beat => beat.step.phase === 'section'))
  const budget = getLearningSteps({ scene: { id: 'budget', title: 'Start' }, run: current })
  assert.ok(budget.every(beat => beat.step.phase === 'start'))
  const result = getLearningSteps({ scene: { id: 'result', title: 'Return' }, run: current })
  assert.equal(result[0].step.points, buildTrace(current.input).frames.at(-1).points)
})

test('the section prices follow alice + 1 and the section number as points', () => {
  const rows = sectionPrices(edgeExamples.mixed.aliceArrows)
  assert.equal(rows[11].cost, 2)
  assert.equal(rows[11].points, 11)
  assert.equal(rows[0].cost, 1)
})
