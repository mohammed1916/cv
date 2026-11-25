import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/minimum-moves-to-equal-array-elements.js'

// Independent oracle: search over the total number of moves k and the final shared value T.
// Element x is left out of e = x + k - T moves, so each e must lie in [0, k] and the e values must
// sum to k (every move leaves out exactly one element). The smallest feasible k is the answer.
// This does not use the minimum-value formula that the solver relies on.
function oracle(nums) {
  const hi = Math.max(...nums)
  const lo = Math.min(...nums)
  for (let k = 0; k <= 400; k++) {
    for (let target = hi; target <= lo + k; target++) {
      let total = 0
      let feasible = true
      for (const x of nums) {
        const left = x + k - target
        if (left < 0 || left > k) {
          feasible = false
          break
        }
        total += left
      }
      if (feasible && total === k) return k
    }
  }
  throw new Error('no answer within the search bound')
}

function lcg(seed) {
  let x = seed
  return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648
}

test('presets and seeded random arrays match the move-search oracle', () => {
  const rand = lcg(453)
  const cases = presets.map(preset => preset.nums)
  for (let k = 0; k < 150; k++) {
    const count = 1 + Math.floor(rand() * 5)
    cases.push(Array.from({ length: count }, () => -6 + Math.floor(rand() * 13)))
  }
  for (const nums of cases) {
    assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('parses comma-separated integers and rejects malformed or oversized input', () => {
  assert.deepEqual(parseInput('1, 0,0,8,6'), [1, 0, 0, 8, 6])
  assert.throws(() => parseInput('1,x'), /comma-separated integers/)
  assert.throws(() => parseInput(''), /at least one value/)
  assert.throws(() => parseInput('1000000001'), /-10\^9 and 10\^9/)
  assert.throws(() => parseInput(Array(13).fill(1).join(',')), /at most 12 values/)
})

test('frames pass the workspace contract and totals match the recorded distances', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of presets.map(preset => preset.nums)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.moves, run.result)
    const recorded = last.diffs.reduce((sum, diff) => sum + diff, 0)
    assert.equal(recorded, run.result)
    assert.equal(run.frames[0].target, null)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('4,9,6,9')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the move-search oracle', () => {
  const cases = [...presets.map(preset => preset.nums), [0, 0, 0], [1, 2, 3], [-5, 5]]
  const script = `${python}\nimport json, sys\nprint(json.dumps([min_moves(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, i) => assert.equal(results[i], oracle(nums), JSON.stringify(nums)))
})
