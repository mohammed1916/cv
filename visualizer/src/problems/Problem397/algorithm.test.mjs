import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle A: breadth-first search over the allowed moves, bounded by 2n + 4.
function bfsOracle(n) {
  const limit = 2 * n + 4
  const dist = new Map([[n, 0]])
  const queue = [n]
  for (let head = 0; head < queue.length; head++) {
    const value = queue[head]
    if (value === 1) return dist.get(value)
    const moves = value % 2 === 0 ? [value / 2] : [value - 1, value + 1]
    for (const next of moves) {
      if (next < 1 || next > limit || dist.has(next)) continue
      dist.set(next, dist.get(value) + 1)
      queue.push(next)
    }
  }
  throw new Error('unreachable')
}

// Independent oracle B: memoised top-down recursion, minimising over both neighbours of an odd value.
function memoOracle(n, memo = new Map()) {
  if (n === 1) return 0
  if (memo.has(n)) return memo.get(n)
  const value = n % 2 === 0 ? 1 + memoOracle(n / 2, memo) : 1 + Math.min(memoOracle(n - 1, memo), memoOracle(n + 1, memo))
  memo.set(n, value)
  return value
}

test('every n from 1 to 1500 matches the breadth-first oracle', () => {
  for (let n = 1; n <= 1500; n++) {
    assert.equal(buildTrace(n).result, bfsOracle(n), `n=${n}`)
  }
})

test('seeded large values match the memoised recursion oracle', () => {
  let seed = 97
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  for (let trial = 0; trial < 300; trial++) {
    const n = 1 + (next() % 2147483647)
    assert.equal(buildTrace(n).result, memoOracle(n), `n=${n}`)
  }
  for (const n of [123, 128, 3, 1, 2147483647, 65535, 1073741823]) {
    assert.equal(buildTrace(n).result, memoOracle(n), `n=${n}`)
  }
})

test('parseInput enforces the stated bounds', () => {
  assert.equal(parseInput('123'), 123)
  assert.throws(() => parseInput('0'), /between 1 and/)
  assert.throws(() => parseInput('2147483648'), /between 1 and/)
  assert.throws(() => parseInput('-3'), /whole number/)
})

test('frames name known phases and existing pseudocode lines, and the final steps match the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 3, 123, 128]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).steps, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const lines = new Set(buildTrace(123).frames.map(frame => frame.activeLine))
  for (const line of lines) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [1, 2, 3, 4, 7, 15, 123, 128, 65535]
  const script = `${python}\nimport json,sys\nprint(json.dumps([integer_replacement(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(n => bfsOracle(n)))
})
