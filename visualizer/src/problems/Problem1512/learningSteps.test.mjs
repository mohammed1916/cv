import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, PHASE_SCENES, SCENE_TEXT, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = stage => stage.scenes.map(s => s.id)
const sample = buildTrace([5, 3, 5, 8, 3, 5])

// Independent oracle: compare every pair of indices directly.
function oracle(nums) {
  let good = 0
  for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) if (nums[i] === nums[j]) good++
  return good
}

test('the guided stages appear in the required order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('the requirements stage has at least eight edge scenes, each backed by a fixed edge input', () => {
  const ids = sceneIds(stage('requirements'))
  assert.ok(ids.length >= 8, `only ${ids.length} requirement scenes`)
  for (const id of ids) assert.ok(EDGE_CASES[id], `missing edge input for ${id}`)
  assert.equal(new Set(ids).size, ids.length)
})

test('the intuition and alternatives stages have the required scene counts', () => {
  assert.ok(sceneIds(stage('intuition')).length >= 3)
  assert.ok(sceneIds(stage('alternatives')).length >= 3)
  assert.equal(sceneIds(stage('selection')).length, 1)
})

test('every scene yields at least one beat for a real run', () => {
  for (const s of guide.stages) {
    if (s.source === 'algorithm-trace') continue
    for (const scene of s.scenes) {
      assert.ok(getLearningSteps({ scene, run: sample }).length >= 1, scene.id)
    }
  }
})

test('every text scene has two to four full sentences', () => {
  for (const s of guide.stages) {
    if (s.source === 'algorithm-trace' || s.id === 'implementation') continue
    for (const scene of s.scenes) {
      const sentences = SCENE_TEXT[scene.id]
      assert.ok(sentences, `no text for ${scene.id}`)
      assert.ok(sentences.length >= 2 && sentences.length <= 4, `${scene.id} has ${sentences.length} sentences`)
      for (const sentence of sentences) assert.match(sentence, /[.!?]$/, scene.id)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  assert.deepEqual(sceneIds(stage('implementation')), Object.keys(PHASE_SCENES))
  for (const scene of stage('implementation').scenes) {
    const phase = PHASE_SCENES[scene.id]
    const expected = sample.frames.filter(f => f.phase === phase)
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(expected.length >= 1, `no ${phase} frames`)
    assert.equal(beats.length, expected.length, scene.id)
    beats.forEach((beat, k) => {
      assert.equal(beat.step.phase, phase)
      assert.equal(beat.step, expected[k])
    })
  }
})

test('implementation scenes yield no beats without a run', () => {
  for (const scene of stage('implementation').scenes) {
    assert.deepEqual(getLearningSteps({ scene, run: null }), [])
  }
})

test('each edge scene input gives the answer its scene states', () => {
  for (const id of sceneIds(stage('requirements'))) {
    const { input, answer } = EDGE_CASES[id]
    assert.equal(buildTrace(input).result, answer, id)
    assert.equal(oracle(input), answer, id)
    const narration = getLearningSteps({ scene: { id, title: id }, run: null })[0].narration
    assert.ok(narration.includes(`The answer is ${answer}.`), `${id} does not state ${answer}`)
  }
})

test('edge inputs stay within the solver limits', () => {
  for (const { input } of Object.values(EDGE_CASES)) {
    assert.doesNotThrow(() => parseInput(JSON.stringify(input)))
  }
})

test('examples in index.jsx are unique, parseable, and at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '(\[[^']*\])'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `${inputs.length} examples`)
  assert.equal(new Set(inputs).size, inputs.length, 'duplicate example')
  for (const text of inputs) assert.ok(buildTrace(parseInput(text)).frames.length > 0, text)
})
