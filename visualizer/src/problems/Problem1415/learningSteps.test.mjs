import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace } from './algorithm.js'
import { examples, happyStrings, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const scenes = guide.stages.flatMap(s => s.scenes ?? [])
const run = ({ n, k }) => ({ input: { n, k }, ...buildTrace({ n, k }) })
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

const EDGE_SCENES = {
  'edge-length-one': examples.singleLength,
  'edge-length-one-beyond': examples.singleLengthBeyond,
  'edge-first-string': examples.firstString,
  'edge-last-string': examples.lastString,
  'edge-beyond-end': examples.beyondEnd,
  'edge-longest': examples.longest,
}

test('the requirements stage has at least eight scenes and every edge case has its own scene', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8, `${ids.length} requirement scenes`)
  for (const id of Object.keys(EDGE_SCENES)) assert.ok(ids.includes(id), id)
  assert.equal(new Set(ids).size, ids.length)
})

test('intuition and alternatives have enough scenes and selection has one', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('every scene has a short id and title and every scene yields at least one beat', () => {
  const current = run({ n: 3, k: 5 })
  for (const scene of scenes) {
    assert.ok(scene.id && scene.title, scene.id)
    if (scene.source === 'algorithm-trace') continue
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    assert.ok(beats.every(beat => beat.narration && beat.title), scene.id)
  }
})

test('text scenes narrate two to four full sentences', () => {
  const current = run({ n: 3, k: 5 })
  const implementation = new Set(stage('implementation').scenes.map(s => s.id))
  for (const scene of scenes) {
    if (scene.source === 'algorithm-trace' || implementation.has(scene.id)) continue
    for (const beat of getLearningSteps({ scene, run: current })) {
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
    }
  }
})

test('implementation scenes draw their beats from the matching trace phases', () => {
  const current = run({ n: 3, k: 5 })
  const expected = { 'start-check': ['start'], 'options': ['inspect'], 'choose-block': ['update'], 'return-answer': ['done'] }
  assert.deepEqual(stage('implementation').scenes.map(s => s.id), Object.keys(expected))
  for (const [id, phasesFor] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length >= 1, id)
    assert.ok(beats.every(beat => phasesFor.includes(beat.step.phase)), id)
  }
  assert.equal(getLearningSteps({ scene: { id: 'options', title: 'o' }, run: current }).length, 3)
})

test('a rank beyond the end has no choose-block beats and an empty answer', () => {
  const { n, k } = examples.beyondEnd
  const current = run({ n, k })
  assert.equal(current.result, '')
  const choose = getLearningSteps({ scene: { id: 'choose-block', title: 'c' }, run: current })
  assert.equal(choose.length, 1)
  assert.equal(choose[0].step, undefined)
})

test('each edge scene answer matches the solver and is stated in its narration', () => {
  for (const [id, input] of Object.entries(EDGE_SCENES)) {
    const answer = buildTrace(input).result
    const expected = answer === '' ? happyStrings(input.n).length < input.k : happyStrings(input.n)[input.k - 1] === answer
    assert.ok(expected, `${id} answer ${JSON.stringify(answer)} disagrees with enumeration`)
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: run(input) })
    if (answer !== '') assert.ok(beat.narration.includes(answer), `${id} narration omits ${answer}`)
    else assert.ok(/empty string/.test(beat.narration), id)
  }
})

test('the rule example and the helper list agree with the solver', () => {
  assert.equal(happyStrings(2).length, 6)
  assert.equal(buildTrace(examples.rule).result, happyStrings(2)[examples.rule.k - 1])
  assert.equal(buildTrace(examples.singleLength).result, 'a')
})

test('index.jsx lists at most six examples with no duplicate inputs', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '([^']*)'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `${inputs.length} examples`)
  assert.equal(new Set(inputs).size, inputs.length)
})
