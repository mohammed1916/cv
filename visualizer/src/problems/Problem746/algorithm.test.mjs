import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/min-cost-climbing-stairs.js'

// Independent oracle: top-down recursion. f(i) is the cost to finish from step i, paying cost[i]
// whenever the climber leaves step i. Any index at or past the top costs nothing more.
function oracle(cost) {
  const n = cost.length
  const finish = i => {
    if (i >= n) return 0
    return cost[i] + Math.min(finish(i + 1), finish(i + 2))
  }
  return Math.min(finish(0), finish(1))
}

function lcg(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

function randomCost(seed) {
  const rand = lcg(seed)
  const length = 2 + Math.floor(rand() * 11)
  return Array.from({ length }, () => Math.floor(rand() * 40))
}

test('random costs and the authored presets match the top-down oracle', () => {
  for (let seed = 1; seed <= 120; seed++) {
    const cost = parseInput(JSON.stringify(randomCost(seed)))
    assert.equal(buildTrace(cost).result, oracle(cost), `seed=${seed}`)
  }
  for (const preset of presets) {
    const cost = parseInput(JSON.stringify(preset.input))
    assert.equal(buildTrace(cost).result, oracle(cost), preset.label)
  }
})

test('the two-step case answers the cheaper start, not the earlier dp value', () => {
  // With costs [10, 15, 20] the best route pays 15 (start on step 1, then 2 steps to the top).
  assert.equal(buildTrace([10, 15, 20]).result, 15)
  assert.equal(buildTrace([13, 8]).result, 8)
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[5]'), /2 to 1000/)
  assert.throws(() => parseInput('[1,1000]'), /0 to 999/)
  assert.throws(() => parseInput('[1,-1]'), /0 to 999/)
  assert.throws(() => parseInput('not json'), /at least two/)
})

test('frames use known phases and pseudocode lines, and dp values never revert', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const cost = presets[0].input
  const run = assertWorkspaceRun(algorithm, buildTrace(cost))
  assert.equal(run.frames.at(-1).phase, 'done')
  run.frames.forEach((frame, index) => {
    if (index === 0) return
    const before = run.frames[index - 1].dp
    before.forEach((value, position) => {
      if (value !== null) assert.equal(frame.dp[position], value, `frame ${index} changed dp[${position}]`)
    })
    assert.notEqual(frame.dp, before, `dp array shared at frame ${index}`)
  })
})

test('every pseudocode line highlighted by a frame has a Python line', () => {
  const used = new Set(buildTrace(presets[0].input).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random costs', () => {
  const cases = [...presets.map(p => p.input), ...Array.from({ length: 40 }, (_, i) => randomCost(i + 1))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([min_cost_climbing_stairs(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((cost, index) => assert.equal(results[index], oracle(cost), `case ${index}`))
})
