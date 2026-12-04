import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, getLearningSteps, IMPL_KINDS } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => (stage.scenes ?? []).map(scene => ({ stage: stage.id, scene })))
const runs = [buildTrace({ names: ['cat', 'cat', 'x'] }), buildTrace({ names: ['a', 'b'] })]

// Answers written out by hand, so the scene text is checked against an independent expectation.
const EXPECTED = {
  'req-one-name': ['solo'],
  'req-all-distinct': ['alpha', 'beta', 'gamma'],
  'req-first-repeat': ['cat', 'cat(1)'],
  'req-repeat-run': ['cat', 'cat(1)', 'cat(2)'],
  'req-independent-bases': ['x', 'y', 'x(1)', 'y(1)', 'x(2)'],
  'req-one-letter': ['a', 'a(1)'],
  'req-six-letters': ['abcdef', 'abcdef(1)'],
  'req-no-parentheses': ['a', 'b', 'a(1)'],
  'req-twenty-requests': Array.from({ length: 20 }, (_, k) => k === 0 ? 'id' : `id(${k})`),
}

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean)

test('every requirement edge scene exists and has a hand-checked answer', () => {
  const requirementIds = guide.stages.find(stage => stage.id === 'requirements').scenes.map(scene => scene.id)
  assert.ok(requirementIds.length >= 8)
  for (const id of requirementIds) {
    assert.ok(EDGE_CASES.some(edge => edge.id === id), `missing edge scene ${id}`)
    assert.ok(EXPECTED[id], `no expected answer for ${id}`)
  }
  for (const edge of EDGE_CASES) {
    assert.deepEqual(buildTrace({ names: edge.names }).result, EXPECTED[edge.id], edge.id)
    assert.ok(getLearningSteps({ scene: { id: edge.id, title: edge.title }, run: runs[0] })[0].narration.includes(EXPECTED[edge.id].join(', ')))
  }
})

test('stage counts meet the brief', () => {
  const count = id => guide.stages.find(stage => stage.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(count('implementation'), Object.keys(IMPL_KINDS).length)
})

test('every scene yields at least one beat on every sample run', () => {
  for (const run of runs) {
    for (const { scene } of scenes) {
      const beats = getLearningSteps({ scene, run })
      assert.ok(beats.length >= 1, scene.id)
      assert.ok(beats.every(beat => typeof beat.narration === 'string' && beat.narration.length > 0), scene.id)
    }
  }
})

test('implementation beats come from the matching frame phase', () => {
  const run = buildTrace({ names: ['cat', 'cat', 'x', 'cat'] })
  for (const [id, kind] of Object.entries(IMPL_KINDS)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    const expected = run.frames.filter(frame => frame.phase === kind)
    if (expected.length) {
      assert.equal(beats.length, expected.length, id)
      beats.forEach((beat, i) => assert.equal(beat.step, expected[i], id))
    } else {
      assert.equal(beats[0].step, undefined, id)
    }
  }
  assert.ok(getLearningSteps({ scene: { id: 'impl-probe', title: 'p' }, run }).some(beat => beat.step?.phase === 'probe'))
})

test('text scenes narrate in two to four sentences', () => {
  for (const { scene } of scenes) {
    if (IMPL_KINDS[scene.id] || EDGE_CASES.some(edge => edge.id === scene.id)) continue
    const [beat] = getLearningSteps({ scene, run: runs[0] })
    const n = sentences(beat.narration).length
    assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
  }
})

test('the route examples parse and are distinct', () => {
  const source = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...source.matchAll(/input: '(\{.*?\})'/g)].map(match => match[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
  for (const input of inputs) assert.ok(parseInput(input).names.length >= 1)
})
