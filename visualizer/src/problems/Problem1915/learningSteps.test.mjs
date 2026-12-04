import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, substringsOf, getLearningSteps, isWonderful } from './learningSteps.js'

const storyGuide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const guide = storyGuide.guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = word => ({ input: { word }, ...buildTrace(parseInput(word)) })
const sentences = text => (text.match(/[.!?](?=\s|$)/g) ?? []).length
const brute = word => {
  let count = 0
  for (let i = 0; i < word.length; i++) for (let j = i; j < word.length; j++) if (isWonderful(word.slice(i, j + 1))) count++
  return count
}

test('every requirement edge case has its own scene and each yields a beat', () => {
  const requirements = guide.stages.find(stage => stage.id === 'requirements').scenes
  assert.equal(requirements.length, storyGuide.edgeCases.length)
  const current = run('cdcd')
  for (const scene of requirements) {
    assert.ok(scene.id.startsWith('edge-'), scene.id)
    const beats = getLearningSteps({ scene, run: current })
    assert.equal(beats.length, 1, scene.id)
    assert.ok(beats[0].title && beats[0].narration, scene.id)
  }
})

test('every non-trace scene yields narrated beats of two to four sentences', () => {
  const current = run('abcab')
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      if (scene.id === 'scan' || scene.id === 'done') continue
      const n = sentences(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace frames', () => {
  const current = run('abcab')
  const scan = getLearningSteps({ scene: { id: 'scan', title: 'Scan' }, run: current })
  assert.equal(scan.length, current.input.word.length)
  assert.ok(scan.every(beat => beat.step.phase === 'scan'))
  assert.ok(scan.every(beat => sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4))
  const done = getLearningSteps({ scene: { id: 'done', title: 'Result' }, run: current })
  assert.equal(done.length, 1)
  assert.equal(done[0].step.phase, 'done')
  assert.equal(done[0].step.answer, current.result)
  const walk = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walk', source: 'algorithm-trace' }, run: current })
  assert.equal(walk.length, current.frames.length)
})

test('authored examples are at most six and distinct', () => {
  const words = Object.values(edgeExamples)
  assert.ok(words.length <= 6)
  assert.equal(new Set(words).size, words.length)
})

test('example answers match the scenes and an exhaustive check', () => {
  assert.equal(buildTrace(parseInput(edgeExamples.singleLetter)).result, 1)
  assert.equal(buildTrace(parseInput(edgeExamples.repeatedLetter)).result, 6)
  assert.equal(buildTrace(parseInput(edgeExamples.twoLetters)).result, 2)
  assert.equal(buildTrace(parseInput(edgeExamples.distinctLetters)).result, 3)
  assert.equal(buildTrace(parseInput(edgeExamples.fullAlphabet)).result, 10)
  assert.equal(buildTrace(parseInput(edgeExamples.evenCounts)).result, 7)
  for (const word of Object.values(edgeExamples)) {
    const counted = substringsOf(word).filter(row => row.wonderful).length
    assert.equal(buildTrace(parseInput(word)).result, counted, word)
    assert.equal(counted, brute(word), word)
  }
})

test('the requirement narration states the answer its example produces', () => {
  const fullAlphabet = scenes.find(scene => scene.id === 'edge-full-alphabet')
  assert.match(getLearningSteps({ scene: fullAlphabet, run: run('cdcd') })[0].narration, /the answer is 10\./)
})

test('invalid inputs are rejected by the parser', () => {
  assert.throws(() => parseInput(''))
  assert.throws(() => parseInput('a'.repeat(17)))
  assert.throws(() => parseInput('k'))
})
