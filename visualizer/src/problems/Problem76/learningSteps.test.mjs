import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EXAMPLE_FOR_SCENE, PHASE_BY_SCENE, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = (s, t) => buildTrace(parseInput(JSON.stringify({ s, t })))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Independent oracle: try every slice, shortest first and leftmost first, and count letters directly.
function oracle(s, t) {
  if (!t) return ''
  const need = {}
  for (const ch of t) need[ch] = (need[ch] || 0) + 1
  for (let length = 1; length <= s.length; length++) {
    for (let start = 0; start + length <= s.length; start++) {
      const have = {}
      for (const ch of s.slice(start, start + length)) have[ch] = (have[ch] || 0) + 1
      if (Object.keys(need).every(ch => (have[ch] || 0) >= need[ch])) return s.slice(start, start + length)
    }
  }
  return ''
}

test('guide outline: problem, one rule plus eight edges, intuition, alternatives, selection, trace stages', () => {
  const stage = id => guide.stages.find(item => item.id === id)
  assert.deepEqual(guide.stages.map(item => item.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('problem').scenes.length, 2)
  const requirements = stage('requirements').scenes.map(scene => scene.id)
  assert.equal(requirements[0], 'rule-cover-counts')
  assert.equal(requirements.filter(id => id.startsWith('edge-')).length, 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').source, 'algorithm-trace-filtered')
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  for (const scene of stage('implementation').scenes) assert.ok(PHASE_BY_SCENE[scene.id], scene.id)
  for (const id of requirements.filter(id => id.startsWith('edge-'))) assert.ok(EXAMPLE_FOR_SCENE[id], id)
})

test('every authored edge example is valid input and its answer matches the brute-force oracle', () => {
  for (const [key, { s, t }] of Object.entries(edgeExamples)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify({ s, t })), key)
    assert.equal(edgeAnswers[key], oracle(s, t), `${key} oracle`)
    assert.equal(run(s, t).result, edgeAnswers[key], `${key} solver`)
  }
})

test('every scene yields beats; text beats have two to four sentences', () => {
  const current = run('QABRACQABBCARBA', 'AABC')
  for (const scene of scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      if (!PHASE_BY_SCENE[scene.id]) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('implementation beats are the real trace frames of their phase, in order', () => {
  const current = run('QABRACQABBCARBA', 'AABC')
  for (const [id, phase] of Object.entries(PHASE_BY_SCENE)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    const expected = current.frames.filter(frame => frame.phase === phase)
    assert.ok(expected.length > 0, id)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, i) => assert.equal(beat.frame, expected[i], id))
  }
})

test('an implementation scene with no matching frame falls back to one text beat', () => {
  const beats = getLearningSteps({ scene: { id: 'impl-best', title: 'Best' }, run: run('aab', 'abb') })
  assert.equal(beats.length, 1)
  assert.equal(beats[0].frame, undefined)
})
