import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--403.js'

// Independent oracle: forward dynamic programming over stone positions, where each
// position stores the set of last-jump lengths that can arrive there.
function oracle(stones) {
  const reach = new Map(stones.map(stone => [stone, new Set()]))
  reach.get(0).add(0)
  for (const stone of stones) {
    for (const k of reach.get(stone)) {
      for (const d of [k - 1, k, k + 1]) {
        if (d <= 0) continue
        const target = stone + d
        if (reach.has(target)) reach.get(target).add(d)
      }
    }
  }
  return reach.get(stones[stones.length - 1]).size > 0
}

function stoneSetOf(stones) { return new Set(stones) }

// Deterministic generator of valid stone arrays (strictly increasing, starting at 0).
function makeRng(seed) {
  let state = seed >>> 0
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32
}

test('presets match their authored expected values and the oracle', () => {
  for (const preset of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify(preset.stones))).result, preset.expected, preset.label)
    assert.equal(oracle(preset.stones), preset.expected, preset.label)
  }
})

test('random valid inputs agree with the forward-DP oracle', () => {
  const rand = makeRng(403)
  for (let trial = 0; trial < 400; trial++) {
    const length = 2 + Math.floor(rand() * 9)
    const stones = [0]
    while (stones.length < length) stones.push(stones.at(-1) + 1 + Math.floor(rand() * 4))
    assert.equal(buildTrace(parseInput(JSON.stringify(stones))).result, oracle(stones), JSON.stringify(stones))
  }
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[0]'), /between 2 and 2000/)
  assert.throws(() => parseInput('[1,2]'), /position 0/)
  assert.throws(() => parseInput('[0,2,2]'), /strictly increasing/)
  assert.throws(() => parseInput('[0,-1]'), /0 to 2\^31/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and pseudocode lines, and never reference later states', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const stones of [[0, 1], [0, 2], [0, 1, 3, 5, 6, 8, 12, 17], [0, 1, 2, 4, 7, 11, 16, 22]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(stones))
    assert.equal(run.frames.at(-1).phase === 'found' || run.frames.at(-1).phase === 'not_found', true)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.stack.every(state => stoneSetOf(stones).has(state.pos)), `frame ${index} stack on a non-stone`)
    })
    // The seen list only grows across frames.
    for (let i = 1; i < run.frames.length; i++) {
      assert.ok(run.frames[i].seen.length >= run.frames[i - 1].seen.length)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([0, 1, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[0, 1], [0, 2], [0, 1, 3, 5, 6, 8, 12, 17], [0, 1, 2, 4, 7, 11, 16, 22], [0, 1, 3, 6, 10, 20], [0, 1, 2, 3, 4, 5]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_cross(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((stones, i) => assert.equal(results[i], oracle(stones), JSON.stringify(stones)))
})
