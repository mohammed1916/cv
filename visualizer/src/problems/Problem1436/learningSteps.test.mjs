import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stages = Object.fromEntries(guide.stages.map(stage => [stage.id, stage]))
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = roads => ({ input: roads, ...buildTrace(roads) })
const sample = run(edgeExamples['edge-branching-paths'].roads)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every edge case has its own scene in the requirements stage', () => {
  const ids = stages.requirements.scenes.map(scene => scene.id)
  assert.ok(ids.length >= 8)
  for (const id of Object.keys(edgeExamples)) assert.ok(ids.includes(id), id)
})

test('stage counts meet the brief', () => {
  assert.ok(stages.intuition.scenes.length >= 3)
  assert.ok(stages.alternatives.scenes.length >= 3)
  assert.equal(stages.selection.scenes.length, 1)
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every non-trace scene yields a narrated beat of two to four sentences', () => {
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: sample })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, `${scene.id}: ${beat.narration}`)
  }
})

test('implementation beats come from the matching trace phases', () => {
  const expected = { 'mark-departures': 'collect', 'check-arrivals': 'search', 'report-answer': 'answer' }
  for (const [id, phase] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: sample })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && beat.step.phase === phase), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'mark-departures', title: 'x' }, run: sample }).length, sample.frames.filter(f => f.phase === 'collect').length)
})

test('edge examples give the answers their scenes state', () => {
  for (const [id, { roads, answer }] of Object.entries(edgeExamples)) {
    if (answer === null) {
      assert.throws(() => parseInput(JSON.stringify(roads)), id)
      continue
    }
    assert.equal(buildTrace(roads).result, answer, id)
    const [beat] = getLearningSteps({ scene: { id, title: id } })
    assert.ok(beat.narration.includes(answer), id)
  }
})

test('edge scenes differ in where the answer is found', () => {
  const searches = id => buildTrace(edgeExamples[id].roads).frames.filter(f => f.phase === 'search').length
  assert.equal(searches('edge-first-road-answer'), 1)
  assert.equal(searches('edge-last-road-answer'), 2)
  assert.equal(buildTrace(edgeExamples['edge-longest-chain'].roads).frames.filter(f => f.phase === 'search').length, 20)
})

test('index examples are valid, unique and at most six', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '(\[.*?\])'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.doesNotThrow(() => parseInput(input), input)
})
