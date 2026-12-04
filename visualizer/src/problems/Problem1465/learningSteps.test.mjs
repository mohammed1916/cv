import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, EDGE_ORDER, EXAMPLES, getLearningSteps } from './learningSteps.js'

const guide = JSON.parse(readFileSync(new URL('./storyGuide.json', import.meta.url), 'utf8'))
const stages = guide.guidedTutorial.stages
const stage = id => stages.find(s => s.id === id)
const mainRun = buildTrace(EXAMPLES[0].input)
const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

// Independent oracle: mark every unit line that is cut, then measure the longest uncut run.
function longestRun(length, cuts) {
  const cut = new Set(cuts)
  let best = 0, run = 0
  for (let x = 1; x <= length; x++) {
    run++
    if (cut.has(x) || x === length) { best = Math.max(best, run); run = 0 }
  }
  return best
}

test('every requirement edge scene exists and has a fixed example', () => {
  const ids = stage('requirements').scenes.map(s => s.id)
  assert.equal(ids.length >= 8, true)
  assert.deepEqual(ids.slice().sort(), EDGE_ORDER.slice().sort())
  for (const id of ids) assert.ok(EDGE_CASES[id], `missing edge case ${id}`)
})

test('every scene yields at least one beat', () => {
  for (const s of stages) {
    for (const scene of s.scenes ?? []) {
      const beats = getLearningSteps({ scene, run: mainRun })
      assert.ok(beats.length >= 1, `${scene.id} has no beats`)
    }
  }
})

test('stage and scene counts match the brief', () => {
  assert.deepEqual(stages.map(s => s.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(stage('intuition').scenes.length >= 3)
  assert.ok(stage('alternatives').scenes.length >= 3)
  assert.equal(stage('selection').scenes.length, 1)
  assert.equal(stage('walkthrough').source, 'algorithm-trace')
})

test('implementation beats come from the matching trace phases', () => {
  const expected = { 'read-input': ['start'], 'sort-points': ['sort'], 'measure-gaps': ['gap'], multiply: ['combine'], 'return-answer': ['done'] }
  for (const [id, phases] of Object.entries(expected)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run: mainRun })
    const frames = mainRun.frames.filter(f => phases.includes(f.phase))
    assert.equal(beats.length, frames.length, id)
    beats.forEach((beat, i) => assert.equal(beat.step, frames[i], `${id} beat ${i}`))
  }
})

test('edge examples give the answers their scenes state', () => {
  for (const id of EDGE_ORDER) {
    const { input, answer, narration } = EDGE_CASES[id]
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, answer, id)
    assert.ok(narration.includes(String(answer)), `${id} narration omits ${answer}`)
    if (input.h > 1000000 || input.w > 1000000) continue
    const oracle = Number((BigInt(longestRun(input.h, input.horizontalCuts)) * BigInt(longestRun(input.w, input.verticalCuts))) % 1000000007n)
    assert.equal(answer, oracle, `${id} oracle`)
  }
})

test('text scenes narrate in two to four sentences', () => {
  for (const s of stages) {
    for (const scene of s.scenes ?? []) {
      if (EDGE_CASES[scene.id]) continue
      const beats = getLearningSteps({ scene, run: mainRun })
      if (beats[0]?.step) continue
      for (const beat of beats) {
        const n = sentences(beat.narration)
        assert.ok(n >= 2 && n <= 4, `${scene.id} has ${n} sentences`)
      }
    }
  }
})

test('authored examples are distinct, legal and within the limit', () => {
  assert.ok(EXAMPLES.length >= 1 && EXAMPLES.length <= 6)
  const keys = EXAMPLES.map(e => JSON.stringify(e.input))
  assert.equal(new Set(keys).size, keys.length)
  assert.equal(new Set(EXAMPLES.map(e => e.label)).size, EXAMPLES.length)
  for (const e of EXAMPLES) assert.doesNotThrow(() => parseInput(JSON.stringify(e.input)), e.label)
})
