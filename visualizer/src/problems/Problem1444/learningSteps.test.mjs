import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildTrace, parseInput } from './algorithm.js'
import { EDGE_CASES, TEXT, IMPLEMENTATION, getLearningSteps } from './learningSteps.js'

const here = dirname(fileURLToPath(import.meta.url))
const guide = JSON.parse(readFileSync(join(here, 'storyGuide.json'), 'utf8')).guidedTutorial
const scenesOf = stageId => guide.stages.find(stage => stage.id === stageId).scenes
const allScenes = guide.stages.flatMap(stage => stage.scenes ?? [])
const MOD = 1000000007

// Independent oracle: plain recursion over rectangles, sharing no code with the trace.
function oracle(grid, k) {
  const R = grid.length, C = grid[0].length
  const apples = (r1, c1, r2, c2) => {
    let n = 0
    for (let r = r1; r < r2; r++) for (let c = c1; c < c2; c++) if (grid[r][c] === 'A') n++
    return n
  }
  const f = (r, c, pieces) => {
    if (pieces === 1) return apples(r, c, R, C) > 0 ? 1 : 0
    let total = 0
    for (let r2 = r + 1; r2 < R; r2++) if (apples(r, c, r2, C) > 0) total += f(r2, c, pieces - 1)
    for (let c2 = c + 1; c2 < C; c2++) if (apples(r, c, R, c2) > 0) total += f(r, c2, pieces - 1)
    return total
  }
  return f(0, 0, k) % MOD
}

const sentences = text => text.split(/(?<=[.!?])\s+/).filter(Boolean).length

test('every requirement scene in the story exists and has an edge example', () => {
  const requirementIds = scenesOf('requirements').map(scene => scene.id)
  assert.ok(requirementIds.length >= 8)
  for (const id of requirementIds) assert.ok(EDGE_CASES[id], `missing edge example for ${id}`)
  assert.equal(new Set(requirementIds).size, requirementIds.length, 'requirement ids must be distinct')
})

test('stage counts meet the brief', () => {
  assert.deepEqual(guide.stages.map(stage => stage.id), ['problem', 'requirements', 'intuition', 'alternatives', 'selection', 'implementation', 'walkthrough'])
  assert.ok(scenesOf('requirements').length >= 8)
  assert.ok(scenesOf('intuition').length >= 3)
  assert.ok(scenesOf('alternatives').length >= 3)
  assert.equal(scenesOf('selection').length, 1)
  assert.equal(guide.stages.at(-1).source, 'algorithm-trace')
})

test('every scene has a short id and a title', () => {
  for (const scene of allScenes) {
    assert.ok(scene.id && scene.id.length <= 24, scene.id)
    assert.ok(scene.title, scene.id)
  }
})

test('every scene yields at least one beat for a loaded run', () => {
  const run = buildTrace(parseInput(JSON.stringify({ pizza: ['..A', 'A..', '.A.'], k: 3 })))
  for (const scene of allScenes) {
    const beats = getLearningSteps({ scene, run })
    assert.ok(beats.length >= 1, scene.id)
  }
})

test('text scenes narrate with two to four full sentences', () => {
  for (const scene of allScenes) {
    if (IMPLEMENTATION[scene.id]) continue
    const [beat] = getLearningSteps({ scene, run: null })
    const count = sentences(beat.narration)
    assert.ok(count >= 2 && count <= 4, `${scene.id} has ${count} sentences`)
  }
})

test('implementation beats come from the matching trace phase', () => {
  const run = buildTrace(parseInput(JSON.stringify({ pizza: ['A.A.', '....', '..A.'], k: 3 })))
  for (const [id, { phase }] of Object.entries(IMPLEMENTATION)) {
    const beats = getLearningSteps({ scene: { id, title: id }, run })
    assert.ok(beats.length >= 1, id)
    for (const beat of beats) {
      assert.equal(beat.step.phase, phase, id)
      const count = sentences(beat.narration)
      assert.ok(count >= 2 && count <= 4, `${id} has ${count} sentences`)
    }
  }
  const cellBeats = getLearningSteps({ scene: { id: 'impl-cell', title: 'x' }, run })
  assert.equal(cellBeats.length, run.frames.filter(frame => frame.phase === 'cell').length)
})

test('implementation scenes skip cleanly for one piece', () => {
  const run = buildTrace(parseInput(JSON.stringify({ pizza: ['A.'], k: 1 })))
  const beats = getLearningSteps({ scene: { id: 'impl-cell', title: 'x' }, run })
  assert.equal(beats.length, 1)
  assert.ok(beats[0].narration.length > 0)
})

test('edge examples give the answers the scenes state', () => {
  for (const [id, edge] of Object.entries(EDGE_CASES)) {
    const [beat] = getLearningSteps({ scene: { id, title: id }, run: null })
    if (edge.rejected) {
      assert.throws(() => parseInput(JSON.stringify(edge.input)), /at least one apple/, id)
      assert.equal(beat.run, null, id)
      continue
    }
    assert.equal(beat.run.result, edge.answer, id)
    assert.equal(oracle(edge.input.pizza, edge.input.k), edge.answer, `oracle disagrees for ${id}`)
    assert.ok(TEXT[id].includes(`${edge.answer}`), `${id} narration should state ${edge.answer}`)
  }
})

test('edge scenes do not depend on the loaded run', () => {
  const first = getLearningSteps({ scene: { id: 'single-row', title: 'x' }, run: null })[0]
  const second = getLearningSteps({ scene: { id: 'single-row', title: 'x' }, run: buildTrace(parseInput('{"pizza":["A"],"k":1}')) })[0]
  assert.equal(first.run.result, second.run.result)
})

test('every reference frame uses a known phase', () => {
  const run = buildTrace(parseInput(JSON.stringify({ pizza: ['..A', 'A..', '.A.'], k: 2 })))
  const known = new Set(Object.values(IMPLEMENTATION).map(item => item.phase))
  for (const frame of run.frames) assert.ok(known.has(frame.phase) || frame.phase === 'base', frame.phase)
})
