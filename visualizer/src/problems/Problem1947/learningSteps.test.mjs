import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stage = id => guide.guidedTutorial.stages.find(item => item.id === id)
const sceneOf = id => ({ id, title: id })
const runOf = example => buildTrace(parseInput(JSON.stringify({ students: example.students, mentors: example.mentors })))
const dp = (students, mentors) => {
  const m = students.length
  const score = (i, j) => students[i].filter((a, k) => a === mentors[j][k]).length
  const best = new Array(1 << m).fill(-1)
  best[0] = 0
  for (let mask = 0; mask < 1 << m; mask++) {
    if (best[mask] < 0) continue
    const i = [...mask.toString(2)].filter(c => c === '1').length
    if (i >= m) continue
    for (let j = 0; j < m; j++) if (!(mask & (1 << j))) best[mask | (1 << j)] = Math.max(best[mask | (1 << j)], best[mask] + score(i, j))
  }
  return best[(1 << m) - 1]
}

test('every requirement edge scene yields a beat', () => {
  const edgeScenes = stage('requirements').scenes.filter(scene => scene.id.startsWith('edge-'))
  assert.equal(edgeScenes.length, 3)
  for (const scene of edgeScenes) {
    const beats = getLearningSteps({ scene: sceneOf(scene.id), run: null })
    assert.ok(beats.length >= 1, `no beat for ${scene.id}`)
    assert.ok(beats[0].narration.length > 0)
  }
})

test('requirement and edge narration has two to four sentences', () => {
  for (const scene of stage('requirements').scenes) {
    for (const beat of getLearningSteps({ scene: sceneOf(scene.id), run: null })) {
      const sentences = beat.narration.split(/(?<=[.!?])\s+/).filter(Boolean).length
      assert.ok(sentences >= 2 && sentences <= 4, `${scene.id} has ${sentences} sentences`)
    }
  }
})

test('implementation beats come from matching frames', () => {
  const run = runOf(edgeExamples.reverseMatches)
  for (const phase of ['search', 'done']) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    const beats = getLearningSteps({ scene: sceneOf(phase), run })
    assert.equal(beats.length, frames.length)
    beats.forEach((beat, index) => {
      assert.equal(beat.step, frames[index])
      assert.equal(beat.step.phase, phase)
      assert.ok(beat.narration.length > 0)
    })
  }
})

test('examples produce the answers the scenes describe', () => {
  const sceneFor = { equalScores: 'edge-equal-scores', onePair: 'edge-one-pair', reverseMatches: 'edge-reverse-matches' }
  for (const [key, example] of Object.entries(edgeExamples)) {
    const run = runOf(example)
    assert.equal(run.result, example.answer, `${key} result`)
    assert.equal(run.result, dp(example.students, example.mentors), `${key} matches bitmask dynamic programming`)
    const [beat] = getLearningSteps({ scene: sceneOf(sceneFor[key]), run: null })
    assert.ok(beat.narration.includes(String(example.answer)), `${key} narration states ${example.answer}`)
  }
})

test('done beat reports the traced best total', () => {
  const example = edgeExamples.reverseMatches
  const run = runOf(example)
  const [beat] = getLearningSteps({ scene: sceneOf('done'), run })
  assert.ok(beat.narration.includes(`Maximum total: ${example.answer}.`))
})

test('edge examples stay within the authored limit', () => {
  assert.ok(Object.keys(edgeExamples).length <= 6)
})
