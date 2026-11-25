import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every colouring of the row, rejecting neighbours with equal colours.
function oracle(costs) {
  if (costs.length === 0) return 0
  let best = Infinity
  const colour = new Array(costs.length).fill(0)
  const walk = (index, total) => {
    if (total >= best) return
    if (index === costs.length) {
      best = total
      return
    }
    for (let c = 0; c < 3; c += 1) {
      if (index > 0 && colour[index - 1] === c) continue
      colour[index] = c
      walk(index + 1, total + costs[index][c])
    }
  }
  walk(0, 0)
  return best
}

// Deterministic pseudo-random rows so the test is repeatable.
function rows(seed, count) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state }
  return Array.from({ length: count }, () => [0, 1, 2].map(() => (next() % 20) + 1))
}

test('random rows of up to seven houses match the exhaustive colouring oracle', () => {
  for (let seed = 1; seed <= 60; seed += 1) {
    const costs = rows(seed, seed % 8)
    const run = buildTrace(parseInput(JSON.stringify(costs)))
    assert.equal(run.result, oracle(costs), `seed=${seed} costs=${JSON.stringify(costs)}`)
  }
})

test('hand-checked boundary cases', () => {
  assert.equal(buildTrace(parseInput('[]')).result, 0)
  assert.equal(buildTrace(parseInput('[[8,3,11]]')).result, 3)
  assert.equal(buildTrace(parseInput('[[5,5,5],[5,5,5],[5,5,5]]')).result, 15)
})

test('input parsing rejects wrong row shapes and non-numeric costs', () => {
  assert.throws(() => parseInput('[[1,2]]'), /exactly three/)
  assert.throws(() => parseInput('[[1,"x",3]]'), /non-numeric/)
  assert.throws(() => parseInput('{"a":1}'), /array/)
  assert.throws(() => parseInput('[1'), /Enter an array/)
})

test('frames name known phases, valid pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const costs of [[], [[8, 3, 11]], [[4, 9, 7], [8, 3, 6], [5, 11, 2]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(costs))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line a frame highlights has a Python line', () => {
  const used = new Set(buildTrace(rows(7, 4)).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [[], [[1, 2, 3]], [[5, 5, 5], [5, 5, 5], [5, 5, 5]], [[4, 9, 7], [8, 3, 6], [5, 11, 2], [9, 4, 7]], rows(3, 6), rows(11, 7)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_cost(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((costs, index) => assert.equal(results[index], oracle(costs), `costs=${JSON.stringify(costs)}`))
})
