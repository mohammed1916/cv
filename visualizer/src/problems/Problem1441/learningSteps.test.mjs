import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const stage = id => guide.stages.find(s => s.id === id)
const sceneIds = id => stage(id).scenes.map(s => s.id)
const allScenes = guide.stages.flatMap(s => s.scenes ?? [])
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Independent oracle: replay the operations against the stream 1..n and check the stack equals the target.
function replays(ops, target, n) {
  const stack = []
  let next = 1
  for (const op of ops) {
    if (op === 'Push') {
      if (next > n) return false
      stack.push(next++)
    } else {
      if (!stack.length) return false
      stack.pop()
    }
  }
  return JSON.stringify(stack) === JSON.stringify(target)
}

const run = ({ target, n }) => ({ input: { target, n }, ...buildTrace({ target, n }) })
const IMPL = { 'impl-advance': 'advance', 'impl-skip': 'skip', 'impl-take': 'take', 'impl-answer': 'answer' }

test('the guide has the seven stages in order', () => {
  assert.deepEqual(guide.stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
})

test('requirements has at least eight scenes and every edge case has its own scene', () => {
  const ids = sceneIds('requirements')
  assert.ok(ids.length >= 8, `found ${ids.length}`)
  assert.equal(new Set(ids).size, ids.length, 'scene ids are unique')
  for (const id of Object.keys(EDGE_SCENES)) assert.ok(ids.includes(id), id)
  assert.equal(Object.keys(EDGE_SCENES).length, 8)
})

test('intuition has at least three scenes, alternatives at least three, selection one', () => {
  assert.ok(sceneIds('intuition').length >= 3)
  assert.ok(sceneIds('alternatives').length >= 3)
  assert.equal(sceneIds('selection').length, 1)
})

test('implementation has one scene per trace operation kind', () => {
  assert.deepEqual(sceneIds('implementation'), Object.keys(IMPL))
})

test('every scene has a short id and a title', () => {
  for (const scene of allScenes) {
    assert.ok(/^[a-z0-9-]+$/.test(scene.id), scene.id)
    assert.ok(scene.title, scene.id)
  }
})

test('every scene yields a beat, and text beats have two to four sentences', () => {
  const current = run({ target: [2, 3, 5], n: 6 })
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run: current })
    assert.ok(beats.length >= 1, scene.id)
    for (const beat of beats) {
      assert.ok(beat.title && beat.narration, scene.id)
      if (!IMPL[scene.id]) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('implementation scenes draw their beats from the matching trace phase', () => {
  const current = run({ target: [2, 3, 5], n: 6 })
  for (const [id, phase] of Object.entries(IMPL)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: current })
    assert.ok(beats.length > 0, id)
    for (const beat of beats) {
      if (beat.step) assert.equal(beat.step.phase, phase, id)
      assert.ok(sentences(beat.narration) >= 2 && sentences(beat.narration) <= 4, id)
    }
    const expected = current.frames.filter(f => f.phase === phase).length
    assert.equal(beats.filter(b => b.step).length, expected, id)
  }
})

test('a run with no skipped value gives the skip scene a narrated beat with no step', () => {
  const none = getLearningSteps({ scene: { id: 'impl-skip', title: 'Skip' }, run: run(edgeExamples.fullStream) })
  assert.equal(none.length, 1)
  assert.equal(none[0].step, undefined)
  assert.ok(sentences(none[0].narration) >= 2)
})

test('edge examples replay to their target and their scenes state the same operation count', () => {
  for (const [scene, name] of Object.entries(EDGE_SCENES)) {
    const { target, n, ops } = edgeExamples[name]
    assert.deepEqual(buildTrace({ target, n }).result, ops, `${name} solver`)
    assert.ok(replays(ops, target, n), `${name} replay`)
    assert.doesNotThrow(() => parseInput(JSON.stringify({ target, n })), name)
    const text = getLearningSteps({ scene: { id: scene, title: scene }, run: run({ target, n }) })[0].narration
    assert.ok(text.includes(`${ops.length} operation`), `${scene} states ${ops.length} operations`)
  }
})

test('the page examples parse, are distinct, and number at most six', () => {
  const src = readFileSync(new URL('./index.jsx', import.meta.url), 'utf8')
  const inputs = [...src.matchAll(/input: '(\{[^']*\})'/g)].map(m => m[1])
  assert.ok(inputs.length >= 1 && inputs.length <= 6, `found ${inputs.length}`)
  assert.equal(new Set(inputs).size, inputs.length, 'no duplicate examples')
  for (const input of inputs) assert.doesNotThrow(() => parseInput(input), input)
})
