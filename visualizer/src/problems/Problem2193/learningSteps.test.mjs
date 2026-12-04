import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = s => ({ input: { s }, ...buildTrace({ s }) })

test('every requirement scene yields a narrated beat', () => {
  const current = run('cabba')
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
  }
})

test('there is one rule scene and one scene for each of the eight edge cases', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(ids.length, 9)
  assert.equal(ids[0], 'palindrome-rule')
  assert.equal(ids.filter(id => id.startsWith('edge-')).length, 8)
})

test('authored edge examples give the expected answers from the trace', () => {
  const expected = {
    palindrome: [edgeExamples.palindrome, 0],
    repeatedLetter: [edgeExamples.repeatedLetter, 0],
    oddAtBoundary: [edgeExamples.oddAtBoundary, 1],
    oddTravels: [edgeExamples.oddTravels, 2],
    adjacentPair: [edgeExamples.adjacentPair, 2],
    oneSwapMatch: [edgeExamples.oneSwapMatch, 1],
  }
  assert.equal(Object.keys(edgeExamples).length, 6)
  for (const [key, [s, answer]] of Object.entries(expected)) {
    assert.equal(buildTrace({ s }).result, answer, key)
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  const current = run('cabba')
  const start = getLearningSteps({ scene: { id: 'set-ends', title: 'Start' }, run: current })
  assert.ok(start.length >= 1 && start.every(beat => beat.step.phase === 'start'))
  const match = getLearningSteps({ scene: { id: 'bring-match', title: 'Match' }, run: current })
  assert.ok(match.every(beat => beat.step.phase === 'match'))
  const odd = getLearningSteps({ scene: { id: 'odd-to-middle', title: 'Odd' }, run: current })
  assert.ok(odd.length >= 1 && odd.every(beat => beat.step.phase === 'odd'))
  const result = getLearningSteps({ scene: { id: 'result', title: 'Result' }, run: current })
  assert.equal(result.length, 1)
  assert.equal(result[0].step.result, 2)
})

test('the odd-letter scene falls back to text when the input has no odd letter', () => {
  const beats = getLearningSteps({ scene: { id: 'odd-to-middle', title: 'Odd' }, run: run('abba') })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].step, undefined)
  assert.ok(beats[0].narration.length > 0)
})

test('intuition and alternatives meet the minimum scene counts', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('selection').scenes[0].id, 'chosen-strategy')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})
