import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeCaseScenes, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const sentences = text => text.split(/[.!?]\s/).filter(Boolean).length
const brute = n => {
  let count = 0
  for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) for (let c = 1; c <= n; c++) if (a * a + b * b === c * c) count++
  return count
}

test('every requirement edge case has its own scene that yields a beat', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8)
  for (const edge of edgeCaseScenes) {
    assert.ok(ids.includes(edge.id), edge.id)
    const beats = getLearningSteps({ scene: { id: edge.id, title: edge.id } })
    assert.equal(beats.length, 1, edge.id)
    assert.ok(beats[0].narration.length > 0, edge.id)
  }
})

test('edge narration is two to four sentences', () => {
  for (const edge of edgeCaseScenes) {
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.id } })
    const n = sentences(beat.narration)
    assert.ok(n >= 2 && n <= 4, `${edge.id}: ${n}`)
  }
})

test('implementation scenes take their beats from the matching trace frames', () => {
  const run = buildTrace({ n: 6 })
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run })
  assert.equal(scan.length, run.frames.filter(frame => frame.phase === 'scan').length)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Return' }, run })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  for (const beat of [...scan, ...done]) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4)
})

test('authored examples produce the answers the edge scenes describe', () => {
  assert.equal(buildTrace({ n: edgeExamples.smallest }).result, 0)
  assert.equal(buildTrace({ n: edgeExamples.equalLegs }).result, 0)
  assert.equal(buildTrace({ n: edgeExamples.overBound }).result, 0)
  assert.equal(buildTrace({ n: edgeExamples.orderedPairs }).result, 2)
  assert.equal(buildTrace({ n: edgeExamples.scaledOut }).result, 2)
  assert.equal(buildTrace({ n: edgeExamples.scaledIn }).result, 4)
  for (const value of Object.values(edgeExamples)) assert.equal(buildTrace({ n: value }).result, brute(value), `n=${value}`)
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('out-of-range edge inputs are rejected by the parser', () => {
  assert.throws(() => parseInput('13'))
  assert.throws(() => parseInput('0'))
  const [above] = getLearningSteps({ scene: { id: 'edge-input-above-cap', title: 'Cap' } })
  assert.equal(above.rejected, true)
})

test('intuition, alternatives and selection scenes yield two to four sentences', () => {
  for (const id of ['square-idea', 'bounded-search', 'root-check', 'triples-brute', 'hypotenuse-first', 'pairs-scan', 'chosen-strategy', 'input-output', 'expected-answer']) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: buildTrace({ n: 9 }) })
    const n = sentences(beat.narration)
    assert.ok(n >= 2 && n <= 4, `${id}: ${n}`)
  }
})
