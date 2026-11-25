import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, squaresTable, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over sums, where each step adds one perfect square.
// The first level that reaches a value is its fewest-squares count.
function bfsDistances(limit) {
  const squares = []
  for (let root = 1; root * root <= limit; root++) squares.push(root * root)
  const dist = new Array(limit + 1).fill(-1)
  dist[0] = 0
  let frontier = [0]
  let level = 0
  while (frontier.length) {
    level++
    const next = []
    for (const value of frontier) {
      for (const square of squares) {
        const reached = value + square
        if (reached <= limit && dist[reached] === -1) {
          dist[reached] = level
          next.push(reached)
        }
      }
    }
    frontier = next
  }
  return dist
}

const ORACLE = bfsDistances(10000)

test('the solver table matches the BFS oracle for every n up to 10^4', () => {
  const table = squaresTable(10000)
  for (let n = 0; n <= 10000; n++) assert.equal(table[n], ORACLE[n], `n=${n}`)
})

test('the traced DP agrees with the oracle for every n up to 100', () => {
  for (let n = 1; n <= 100; n++) {
    assert.equal(buildTrace(n).result, ORACLE[n], `n=${n}`)
  }
})

test('parses whole numbers and rejects out-of-range values', () => {
  assert.equal(parseInput('12'), 12)
  assert.throws(() => parseInput('0'), /at least 1/)
  assert.throws(() => parseInput('101'), /Visual limit/)
  assert.throws(() => parseInput('x'), /whole number/)
})

test('frames name known phases and lines, and the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 12, 13, 49]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.output, run.result)
    assert.equal(last.dp[n], ORACLE[n])
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(12).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...Array.from({ length: 100 }, (_, index) => index + 1), 9999, 10000]
  const script = `${python}\nimport json,sys\nprint(json.dumps([num_squares(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((n, index) => assert.equal(results[index], ORACLE[n], `n=${n}`))
})
