import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const sceneById = new Map(stages.flatMap(stage => (stage.scenes ?? []).map(scene => [scene.id, { ...scene, stage: stage.id }])))
const sample = buildTrace({ arr: [3, -1, 8, 2], k: 2 })
const sentenceCount = text => (text.match(/[^.!?]+[.!?]+/g) ?? []).length

test('the guided stages run in the required order', () => {
  assert.deepEqual(stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.equal(stages.at(-1).source, 'algorithm-trace')
})

test('every requirement edge case has its own scene', () => {
  const requirementIds = stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirementIds.length >= 8, `only ${requirementIds.length} requirement scenes`)
  assert.deepEqual(new Set(requirementIds), new Set(EDGE_CASES.map(c => c.id)))
  assert.equal(new Set(requirementIds).size, requirementIds.length)
})

test('stage counts meet the brief', () => {
  const count = id => stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), 6)
})

test('every scene yields at least one beat', () => {
  for (const [id, scene] of sceneById) {
    const beats = getLearningSteps({ scene: { id, title: scene.title }, run: sample })
    assert.ok(beats.length >= 1, `scene ${id} has no beats`)
  }
})

test('text scenes narrate in two to four sentences', () => {
  for (const [id, scene] of sceneById) {
    if (scene.stage === 'implementation') continue
    for (const beat of getLearningSteps({ scene: { id, title: scene.title }, run: sample })) {
      const n = sentenceCount(beat.narration)
      assert.ok(n >= 2 && n <= 4, `${id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the matching trace phase', () => {
  const expected = {
    'read-input': 'start', 'sort-values': 'sort', 'find-median': 'median',
    'rank-strength': 'rank', 'take-strongest': 'take', 'return-answer': 'done',
  }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    const frames = sample.frames.filter(frame => frame.phase === phase)
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => {
      assert.equal(beat.step, frames[i], id)
      assert.equal(beat.step.phase, phase)
    })
  }
})

test('each edge example gives the answer its scene states', () => {
  for (const edge of EDGE_CASES) {
    const run = buildTrace(edge.input)
    assert.deepEqual(run.result, edge.answer, edge.id)
    assert.equal(run.result.length, edge.input.k, edge.id)
    const [beat] = getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: sample })
    assert.ok(beat.narration.includes(`[${edge.answer.join(', ')}]`), edge.id)
  }
})

test('index examples parse, are unique, and number at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']+)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `${inputs.length} examples`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) assert.doesNotThrow(() => parseInput(text), text)
})
