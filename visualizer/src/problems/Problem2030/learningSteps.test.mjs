import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(item => item.id === id)
const run = input => ({ input, ...buildTrace(input) })
const current = run({ s: 'leetcode', k: 3, letter: 'e', repetition: 1 })

const EXPECTED = {
  noRequirement: 'ad',
  wholeString: 'bcab',
  singleSlot: 'c',
  allSlotsRequired: 'bb',
  lateRequired: 'az',
  skipSmallest: 'bad',
}

// Independent oracle: enumerate every index subset of size k and keep the lexicographically smallest valid string.
function oracle({ s, k, letter, repetition }) {
  let best = null
  for (let m = 0; m < 1 << s.length; m++) {
    let text = '', count = 0, size = 0
    for (let i = 0; i < s.length; i++) if (m & (1 << i)) { text += s[i]; size++; if (s[i] === letter) count++ }
    if (size !== k || count < repetition) continue
    if (best === null || text < best) best = text
  }
  return best
}

test('the requirements stage has the rule scene and at least eight edge-case scenes, one per edge case', () => {
  const ids = stage('requirements').scenes.map(scene => scene.id)
  assert.ok(ids.includes('required-letter-rule'))
  const edgeIds = ids.filter(id => id.startsWith('edge-'))
  assert.ok(edgeIds.length >= 8)
  assert.deepEqual(edgeIds.slice().sort(), Object.keys(EDGE_SCENES).sort())
  assert.equal(new Set(edgeIds).size, edgeIds.length)
})

test('authored edge examples are valid inputs with at most six entries', () => {
  const inputs = Object.values(edgeExamples)
  assert.ok(inputs.length <= 6)
  for (const { s, k, letter, repetition } of inputs) {
    assert.match(s, /^[a-z]{1,30}$/)
    assert.ok(Number.isInteger(k) && k >= 1 && k <= s.length)
    assert.match(letter, /^[a-z]$/)
    assert.ok(Number.isInteger(repetition) && repetition >= 0 && repetition <= k)
    assert.ok(s.split(letter).length - 1 >= repetition)
  }
})

test('edge examples produce the expected answers through buildTrace and the oracle', () => {
  for (const [name, input] of Object.entries(edgeExamples)) {
    assert.equal(buildTrace(input).result, EXPECTED[name], name)
    assert.equal(oracle(input), EXPECTED[name], name)
  }
})

test('every requirement scene yields a narrated beat that names its example answer', () => {
  for (const scene of stage('requirements').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.title && beat.narration), scene.id)
    const example = EDGE_SCENES[scene.id]
    if (example) assert.ok(beats[0].narration.includes(`"${EXPECTED[example.example]}"`), scene.id)
  }
})

test('every problem, intuition, alternative and selection scene yields a beat', () => {
  for (const id of ['problem', 'intuition', 'alternatives', 'selection']) {
    for (const scene of stage(id).scenes) {
      const beats = getLearningSteps({ scene, run: current })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => beat.narration), scene.id)
    }
  }
})

test('implementation scenes draw their beats from the matching trace frames', () => {
  for (const scene of stage('implementation').scenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    const frames = current.frames.filter(frame => frame.phase === scene.id)
    if (frames.length) {
      assert.equal(beats.length, frames.length, scene.id)
      beats.forEach((beat, index) => assert.equal(beat.step, frames[index], scene.id))
    } else {
      assert.equal(beats[0].step, undefined, scene.id)
    }
  }
})

test('the walkthrough is built from every trace frame', () => {
  const walkthrough = stage('walkthrough')
  assert.equal(walkthrough.source, 'algorithm-trace')
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough', source: 'algorithm-trace' }, run: current })
  assert.equal(beats.length, current.frames.length)
})
