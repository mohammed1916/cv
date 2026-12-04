import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => ({ input, ...buildTrace(input) })
const sample = run({ candies: [3, 4, 6, 2, 4], extraCandies: 2 })

const requirementIds = () => guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)

test('the story has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every requirement edge case has its own scene', () => {
  const ids = requirementIds()
  assert.ok(ids.length >= 8)
  assert.deepEqual(ids.filter(id => id.startsWith('edge-')).sort(), Object.keys(EDGE_SCENES).sort())
  assert.equal(new Set(ids).size, ids.length)
})

test('intuition, alternatives and implementation meet their minimum scene counts', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 4)
})

test('every text scene yields at least one narrated beat of 2 to 4 sentences where text', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
    if (!scene.id.startsWith('impl-')) {
      for (const beat of beats) {
        const sentences = beat.narration.split(/(?<=[.!?])\s+(?=[A-Z])/).length
        assert.ok(sentences >= 1 && sentences <= 4, `${scene.id}: ${sentences} sentences`)
      }
    }
  }
})

test('every text scene has at least two sentences of narration unless it is a single-frame edge', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || scene.id.startsWith('impl-')) continue
    const [beat] = getLearningSteps({ scene, run: sample })
    assert.ok(beat.narration.split(/(?<=[.!?])\s+(?=[A-Z])/).length >= 2, scene.id)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = { 'impl-start': 'start', 'impl-maximum': 'maximum', 'impl-test': 'test', 'impl-done': 'done' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-test', title: 'x' }, run: sample }).length, sample.input.candies.length)
})

test('walkthrough beats follow every trace frame', () => {
  const beats = getLearningSteps({ scene: { id: 'walkthrough', title: 'Walkthrough' }, run: sample })
  assert.equal(beats.length, sample.frames.length)
})

test('edge examples are valid input and give the flags their scenes state', () => {
  for (const [key, input] of Object.entries(edgeExamples)) {
    assert.deepEqual(parseInput(JSON.stringify(input)), input, key)
    assert.deepEqual(buildTrace(input).result, edgeAnswers[key], key)
  }
})

test('each edge scene narration states the answer its example produces', () => {
  for (const [id, { example }] of Object.entries(EDGE_SCENES)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    const stated = JSON.stringify(edgeAnswers[example]).replace(/,/g, ', ')
    assert.ok(beat.narration.includes(stated), `${id} should state ${stated}`)
  }
})

test('index examples are unique, valid and at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `count ${inputs.length}`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
})
