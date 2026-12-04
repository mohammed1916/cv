import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, TEXT_SCENES, OPERATION_PHASE, getLearningSteps, edgeTrace } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const stages = guide.stages
const sceneOf = id => stages.flatMap(stage => stage.scenes ?? []).find(scene => scene.id === id)
const sample = buildTrace({ salary: [4200, 1000, 8600, 3100, 5300] })
const sentences = text => text.trim().split(/(?<=[.!?])(?=\s|$)/).filter(part => part.trim()).length

test('the stages appear in the required order', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every requirement edge scene exists in the story and in the fixed inputs', () => {
  const requirements = stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  const edges = requirements.filter(id => id.startsWith('edge-'))
  assert.ok(edges.length >= 8, `expected at least 8 edge scenes, found ${edges.length}`)
  for (const id of edges) assert.ok(EDGE_CASES[id], `missing fixed input for ${id}`)
  assert.equal(new Set(requirements).size, requirements.length)
})

test('stage scene counts meet the brief', () => {
  const count = id => stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), Object.keys(OPERATION_PHASE).length)
})

test('every story scene yields at least one beat', () => {
  for (const stage of stages.filter(stage => stage.scenes)) {
    for (const scene of stage.scenes) {
      assert.ok(getLearningSteps({ scene, run: sample }).length >= 1, `${scene.id} has no beat`)
    }
  }
})

test('text and edge scenes narrate in two to four sentences', () => {
  for (const id of [...Object.keys(TEXT_SCENES), ...Object.keys(EDGE_CASES)]) {
    const [beat] = getLearningSteps({ scene: sceneOf(id) ?? { id, title: id }, run: sample })
    const n = sentences(beat.narration)
    assert.ok(n >= 2 && n <= 4, `${id} has ${n} sentences`)
  }
})

test('implementation beats come from the frames of their phase', () => {
  for (const [id, phase] of Object.entries(OPERATION_PHASE)) {
    const beats = getLearningSteps({ scene: sceneOf(id), run: sample })
    const expected = sample.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, expected.length, id)
    beats.forEach((beat, k) => {
      assert.equal(beat.step, expected[k])
      assert.equal(beat.step.phase, phase)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, `${id} beat ${k}`)
    })
  }
  assert.deepEqual(getLearningSteps({ scene: sceneOf('scan-salaries'), run: null }), [])
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, data] of Object.entries(EDGE_CASES)) {
    assert.equal(edgeTrace(id).result, data.answer, id)
    assert.ok(data.narration.includes(String(data.answer)), `${id} narration omits ${data.answer}`)
    assert.doesNotThrow(() => parseInput(JSON.stringify({ salary: data.salary })), id)
  }
})

test('index.jsx examples are authored, unique, parseable and at most six', () => {
  const source = readFileSync(join(here, 'index.jsx'), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `found ${inputs.length} examples`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
})
