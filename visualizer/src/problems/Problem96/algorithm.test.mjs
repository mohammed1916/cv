import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate root choices over key ranges with memoised recursion (no table of sizes).
function oracle(n) {
  const memo = new Map()
  const count = (lo, hi) => {
    if (lo > hi) return 1
    const key = `${lo}:${hi}`
    if (memo.has(key)) return memo.get(key)
    let total = 0
    for (let root = lo; root <= hi; root++) total += count(lo, root - 1) * count(root + 1, hi)
    memo.set(key, total)
    return total
  }
  return count(1, n)
}

const hasPython = spawnSync('python3', ['--version']).status === 0

test('known small values match the oracle', () => {
  assert.deepEqual([1, 2, 3, 4, 5].map(n => buildTrace(n).result), [1, 2, 5, 14, 42])
})

test('every n from 1 to 19 matches the recursive oracle', () => {
  for (let n = 1; n <= 19; n++) assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
})

test('parser enforces the official range', () => {
  assert.throws(() => parseInput('0'), /between 1 and 19/)
  assert.throws(() => parseInput('20'), /between 1 and 19/)
  assert.throws(() => parseInput('x'), /whole number/)
})

test('frames name known phases and existing lines, and the last frame is done with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 8, 12]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.dp[n], run.result)
    // Snapshots are independent: the first frame has not computed the answer yet (n > 1).
    if (n > 1) assert.equal(run.frames[0].dp[n], 0)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(6).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', { skip: !hasPython }, () => {
  const inputs = Array.from({ length: 19 }, (_, index) => index + 1)
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): num_trees(n) for n in json.loads(sys.argv[1])}))`
  const out = spawnSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  assert.equal(out.status, 0, out.stderr)
  const results = JSON.parse(out.stdout)
  for (const n of inputs) assert.equal(results[String(n)], oracle(n), `n=${n}`)
})
