import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, DETAIL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: plain minimax recursion with memoisation on [lo, hi], written separately from the solver.
function oracle(n) {
  const memo = new Map()
  const solve = (lo, hi) => {
    if (lo >= hi) return 0
    const key = `${lo},${hi}`
    if (memo.has(key)) return memo.get(key)
    let best = Infinity
    for (let x = lo; x <= hi; x++) {
      best = Math.min(best, x + Math.max(solve(lo, x - 1), solve(x + 1, hi)))
    }
    memo.set(key, best)
    return best
  }
  return solve(1, n)
}

test('detailed-mode answers match the minimax oracle for n from 1 to 30', () => {
  for (let n = 1; n <= DETAIL_LIMIT; n++) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('summary-mode answers match the minimax oracle for larger n', () => {
  for (const n of [31, 40, 57, 100]) {
    assert.equal(buildTrace(n).result, oracle(n), `n=${n}`)
  }
})

test('known small values: n=1 is 0, n=2 is 1, n=3 is 2', () => {
  assert.equal(buildTrace(1).result, 0)
  assert.equal(buildTrace(2).result, 1)
  assert.equal(buildTrace(3).result, 2)
})

test('parseInput accepts whole numbers 1 to 200 and rejects others', () => {
  assert.equal(parseInput('12'), 12)
  assert.equal(parseInput(' 200 '), 200)
  assert.throws(() => parseInput('0'), /between 1 and 200/)
  assert.throws(() => parseInput('201'), /between 1 and 200/)
  assert.throws(() => parseInput('1.5'), /whole number/)
})

test('frames name known phases and existing pseudocode lines; table snapshots only grow', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 7, 12]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.table.length >= previous)
      previous = frame.table.length
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(12).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const values = [1, 2, 3, 7, 12, 25, 40]
  const script = `${python}\nimport json,sys\nprint(json.dumps([get_money_amount(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(values)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  values.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
