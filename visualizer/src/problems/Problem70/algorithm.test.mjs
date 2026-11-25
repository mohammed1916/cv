import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count compositions of s into parts of size 1 and 2 by a sum-indexed table.
function oracle(n) {
  const ways = new Map([[0, 1]])
  for (let s = 1; s <= n; s++) ways.set(s, (ways.get(s - 1) ?? 0) + (ways.get(s - 2) ?? 0))
  return ways.get(n)
}

// Brute force for small n: enumerate every sequence of 1s and 2s that sums to n.
function bruteForce(n, sum = 0) {
  if (sum === n) return 1
  if (sum > n) return 0
  return bruteForce(n, sum + 1) + bruteForce(n, sum + 2)
}

test('every n from 1 to 45 matches the composition-count oracle', () => {
  for (let n = 1; n <= 45; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('small n also matches brute-force enumeration', () => {
  for (let n = 1; n <= 15; n++) assert.equal(oracle(n), bruteForce(n), `n=${n}`)
})

test('rejects non-integers and values outside 1..45', () => {
  assert.throws(() => parseInput('0'), /between 1 and 45/)
  assert.throws(() => parseInput('46'), /between 1 and 45/)
  assert.throws(() => parseInput('abc'), /whole number/)
})

test('frames use known phases and valid lines, and the final frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 7, 12, 45]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).one, run.result)
    assert.equal(run.frames.at(-1).known[n], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput('9')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [1, 2, 3, 7, 12, 30, 45]
  const script = `${python}\nimport json,sys\nprint(json.dumps({str(n): climb_stairs(n) for n in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  for (const n of inputs) assert.equal(results[String(n)], oracle(n), `n=${n}`)
})
