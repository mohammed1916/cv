import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, edgeExamples, FRAME_KINDS, TEXT } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const MOD = 1000000007
const run = buildTrace(parseInput('5'))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('requirements stage has at least 8 scenes, including the named edge cases', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.ok(ids.length >= 8, `got ${ids.length}`)
  for (const id of ['edge-one-row', 'edge-one-transition', 'edge-first-wrap', 'edge-max-rows', 'edge-zero-rows', 'edge-non-integer']) {
    assert.ok(ids.includes(id), `missing ${id}`)
  }
})

test('intuition, alternatives and selection meet their minimum scene counts', () => {
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
})

test('implementation has one scene per trace frame kind', () => {
  const ids = stage('implementation').scenes.map(s => s.id)
  assert.deepEqual(ids, Object.keys(FRAME_KINDS))
})

test('every scene in every stage yields at least one beat', () => {
  for (const st of stages) {
    for (const scene of st.scenes ?? []) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, `${scene.id} has no beat`)
    }
  }
})

test('text scenes narrate 2 to 4 sentences', () => {
  for (const st of stages) {
    for (const scene of st.scenes ?? []) {
      if (FRAME_KINDS[scene.id]) continue
      const [beat] = getLearningSteps({ scene, run })
      const n = sentences(beat.narration).length
      assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
    }
  }
})

test('implementation beats come from the right frame kinds', () => {
  for (const [id, kinds] of Object.entries(FRAME_KINDS)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(f => kinds.includes(f.kind))
    assert.equal(beats.length, expected.length, id)
    beats.forEach((b, i) => {
      assert.equal(b.step, expected[i])
      assert.ok(kinds.includes(b.step.kind))
    })
  }
})

test('edge examples give the answers the scenes state', () => {
  assert.equal(buildTrace(edgeExamples.oneRow).result, edgeExamples.oneRowAnswer)
  assert.equal(edgeExamples.oneRowAnswer, 12)
  assert.equal(buildTrace(edgeExamples.oneTransition).result, edgeExamples.oneTransitionAnswer)
  assert.equal(edgeExamples.oneTransitionAnswer, 54)
  const wrap = buildTrace(edgeExamples.maxRows).frames.find(f => f.kind === 'transition' && f.snapshot.wrapped)
  assert.equal(wrap.snapshot.row, edgeExamples.wrapRow)
  assert.ok(wrap.snapshot.rawAba >= MOD || wrap.snapshot.rawAbc >= MOD)
  assert.ok(TEXT['edge-first-wrap'].includes(String(edgeExamples.wrapRow)))
  assert.ok(buildTrace(edgeExamples.maxRows).result < MOD)
})

test('input edge cases are rejected before a trace is built', () => {
  assert.throws(() => parseInput('0'))
  assert.throws(() => parseInput('-3'))
  assert.throws(() => parseInput('2.5'))
  assert.throws(() => parseInput('61'))
  assert.equal(parseInput('60'), 60)
})

test('enumerated rows give six ABA and six ABC states, each compatible with its own shape counts', async () => {
  const { validRows, rowShape, compatible } = await import('./learningSteps.js')
  assert.equal(validRows.length, 12)
  assert.equal(validRows.filter(r => rowShape(r) === 'ABA').length, 6)
  assert.equal(validRows.filter(r => rowShape(r) === 'ABC').length, 6)
  const aba = validRows.find(r => rowShape(r) === 'ABA')
  const abc = validRows.find(r => rowShape(r) === 'ABC')
  assert.equal(validRows.filter(r => compatible(aba, r)).length, 5)
  assert.equal(validRows.filter(r => compatible(abc, r)).length, 4)
})
