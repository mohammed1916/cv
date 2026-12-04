import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8')).guidedTutorial
const scenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const run = input => buildTrace(parseInput(input))
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every scene in the guide yields at least one beat', () => {
  for (const input of ['12123', '5', '9081726354']) {
    for (const scene of scenes) {
      const beats = getLearningSteps({ scene, run: run(input) })
      assert.ok(beats.length >= 1, `${scene.id} on ${input}`)
      assert.ok(beats.every(b => b.narration.trim().length > 0), scene.id)
    }
  }
})

test('narration beats are two to four sentences', () => {
  for (const { input } of EDGE_EXAMPLES) {
    for (const scene of scenes) {
      for (const beat of getLearningSteps({ scene, run: run(input) })) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id}: ${n} sentences`)
      }
    }
  }
})

test('requirement and intuition stages have the required scene counts', () => {
  const count = id => guide.stages.find(s => s.id === id).scenes.length
  assert.ok(count('requirements') >= 8)
  assert.ok(count('intuition') >= 3)
  assert.ok(count('alternatives') >= 3)
  assert.equal(count('selection'), 1)
  assert.equal(new Set(scenes.map(s => s.id)).size, scenes.length)
})

test('edge scenes exist and each has an authored example', () => {
  const edgeIds = scenes.filter(s => s.id.startsWith('edge-')).map(s => s.id)
  assert.ok(edgeIds.length >= 6)
  for (const id of edgeIds) assert.ok(EDGE_EXAMPLES.some(e => e.sceneId === id), id)
  const inputs = EDGE_EXAMPLES.map(e => e.input)
  assert.ok(inputs.length <= 6)
  assert.equal(new Set(inputs).size, inputs.length)
})

test('edge example answers match the solver', () => {
  for (const ex of EDGE_EXAMPLES) assert.equal(run(ex.input).result, ex.answer, ex.input)
})

test('implementation beats filter the matching trace frames', () => {
  const r = run('12123')
  for (const phase of ['start', 'prefix', 'check', 'record', 'done']) {
    const scene = { id: `phase-${phase}`, title: phase }
    const beats = getLearningSteps({ scene, run: r })
    const expected = r.frames.filter(f => f.phase === phase)
    if (!expected.length) { assert.equal(beats[0].step, null); continue }
    assert.equal(beats.length, expected.length, phase)
    beats.forEach((b, i) => assert.equal(b.step, expected[i]))
  }
})
