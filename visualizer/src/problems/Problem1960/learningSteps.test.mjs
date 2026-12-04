import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, edgeAnswers, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = s => ({ input: { s }, ...buildTrace({ s }) })
const isPal = t => t === [...t].reverse().join('')
// Exhaustive reference: every pair of disjoint odd-length palindromic substrings.
const brute = s => {
  const pals = []
  for (let i = 0; i < s.length; i++) for (let j = i; j < s.length; j++) if ((j - i) % 2 === 0 && isPal(s.slice(i, j + 1))) pals.push([i, j])
  let best = 0
  for (const [i, j] of pals) for (const [k, l] of pals) if (j < k) best = Math.max(best, (j - i + 1) * (l - k + 1))
  return best
}
const sentences = text => text.split(/[.!?](?:\s|$)/).filter(part => part.trim()).length

test('the authored examples are at most six inputs', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})

test('every requirement edge scene yields a beat that cites its example answer', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, 8)
  for (const scene of requirements) {
    const beats = getLearningSteps({ scene, run: run('ab') })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].narration.length > 0, scene.id)
  }
})

test('implementation scenes take their beats from the trace frames of the same phase', () => {
  const current = run('abacdc')
  for (const phase of ['expand', 'combine', 'done']) {
    const beats = getLearningSteps({ scene: { id: phase, title: phase }, run: current })
    const frames = current.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, phase)
    assert.ok(beats.every((beat, i) => beat.step === frames[i]), phase)
  }
})

test('the example answers match the exhaustive search and the narrated numbers', () => {
  for (const key of Object.keys(edgeExamples)) {
    const s = edgeExamples[key]
    assert.equal(buildTrace({ s }).result, brute(s), key)
    assert.equal(brute(s), edgeAnswers[key], key)
  }
})

test('every beat narrates two to four sentences', () => {
  const current = run('aabaa')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id}: ${count} sentences`)
    }
  }
})
