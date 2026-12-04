import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, edgeAnswers, edgeInvalid, edgeRun, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const textScenes = scenes.filter(s => !s.id.startsWith('impl-'))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const EDGE_IDS = ['edge-one-card', 'edge-one-end', 'edge-take-all', 'edge-leave-one', 'edge-all-left', 'edge-all-right', 'edge-negative', 'edge-ties', 'edge-size-limits']

// Independent oracle: every split of k cards between the two ends.
function oracle(cards, k) {
  let best = -Infinity
  for (let l = 0; l <= k; l++) {
    let total = 0
    for (let i = 0; i < l; i++) total += cards[i]
    for (let i = 0; i < k - l; i++) total += cards[cards.length - 1 - i]
    best = Math.max(best, total)
  }
  return best
}

test('stage counts meet the brief', () => {
  assert.ok(stage('requirements').scenes.length >= 8)
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('implementation').scenes.length, 4)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('every requirement edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  for (const id of EDGE_IDS) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every scene yields at least one beat with a narration', () => {
  const current = buildTrace({ cards: [3, 1, 6, 8, 2, 9], k: 3 })
  for (const scene of scenes) {
    if (scene.source) continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('text scenes narrate two to four full sentences', () => {
  const current = buildTrace({ cards: [3, 1, 6, 8, 2, 9], k: 3 })
  for (const scene of textScenes) {
    const [beat] = getLearningSteps({ scene, run: current })
    const count = sentences(beat.narration)
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const current = buildTrace({ cards: [3, 1, 6, 8, 2, 9], k: 3 })
  const expected = { 'impl-take': ['take'], 'impl-swap': ['swap'], 'impl-record': ['record'], 'impl-result': ['result'] }
  for (const [id, phases] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => beat.step && phases.includes(beat.step.phase)), id)
    assert.equal(beats.length, current.frames.filter(f => phases.includes(f.phase)).length, id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'impl-swap', title: 'x' }, run: current }).length, 3)
})

test('edge-case decks give the answers the scenes state', () => {
  for (const id of EDGE_IDS.filter(id => id !== 'edge-size-limits')) {
    const run = edgeRun(id)
    assert.equal(run.result, edgeAnswers[id], id)
    assert.equal(run.result, oracle(edgeExamples[id].cards, edgeExamples[id].k), id)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    assert.ok(beat.narration.includes(String(edgeAnswers[id])), id)
  }
})

test('the size-limit scene example is rejected by the parser', () => {
  assert.throws(() => parseInput(JSON.stringify(edgeInvalid)), /k must be from 1 to 2/)
})

test('the examples in index.jsx are unique, at most six, and solve correctly', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '(\{[^']*\})'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `count ${inputs.length}`)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const text of inputs) {
    const { cards, k } = parseInput(text)
    assert.equal(buildTrace({ cards, k }).result, oracle(cards, k), text)
  }
})
