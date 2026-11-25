import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle 1: the binomial coefficient C(m + n - 2, m - 1), computed with exact integers.
function binomialOracle(m, n) {
  const total = m + n - 2
  const choose = m - 1
  let value = 1n
  for (let i = 1; i <= choose; i++) value = (value * BigInt(total - choose + i)) / BigInt(i)
  return Number(value)
}

// Independent oracle 2: count every right/down route by plain recursion, with no table.
function bruteOracle(m, n, r = 0, c = 0) {
  if (r === m - 1 && c === n - 1) return 1
  let count = 0
  if (r + 1 < m) count += bruteOracle(m, n, r + 1, c)
  if (c + 1 < n) count += bruteOracle(m, n, r, c + 1)
  return count
}

test('the table result matches the binomial formula for every grid up to the visual limit', () => {
  for (let m = 1; m <= VISUAL_LIMIT; m++) {
    for (let n = 1; n <= VISUAL_LIMIT; n++) {
      assert.equal(buildTrace({ m, n }).result, binomialOracle(m, n), `m=${m} n=${n}`)
    }
  }
})

test('small grids agree with brute-force route enumeration', () => {
  for (let m = 1; m <= 6; m++) {
    for (let n = 1; n <= 6; n++) {
      assert.equal(buildTrace({ m, n }).result, bruteOracle(m, n), `m=${m} n=${n}`)
    }
  }
})

test('large official-range grids have an exact count from the formula', () => {
  // The solver itself has no size limit; only the drawing does.
  assert.equal(binomialOracle(1, 100), 1)
  assert.equal(binomialOracle(3, 100), 5050)
})

test('rejects values outside the official range and the visual limit', () => {
  assert.throws(() => parseInput('{"m":0,"n":3}'), /m must be/)
  assert.throws(() => parseInput('{"m":3,"n":101}'), /n must be/)
  assert.throws(() => parseInput('{"m":13,"n":3}'), /Visual limit/)
  assert.throws(() => parseInput('nope'), /JSON object/)
  assert.deepEqual(parseInput('{"m":5,"n":7}'), { m: 5, n: 7 })
})

test('traces are valid workspace runs and every frame is a snapshot of the table', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ m: 1, n: 9 }, { m: 5, n: 7 }, { m: 6, n: 6 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).value, run.result)
    const filled = run.frames.map(frame => frame.dp.flat().filter(value => value > 0).length)
    for (let i = 1; i < filled.length; i++) assert.ok(filled[i] >= filled[i - 1])
    // The first frame must not show later sums.
    assert.ok(run.frames[0].dp.every(row => row.every(value => value === 1)))
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ m: 3, n: 4 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [[1, 1], [1, 9], [8, 1], [3, 7], [5, 7], [6, 6], [12, 12]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([unique_paths(m, n) for m, n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach(([m, n], index) => assert.equal(answers[index], binomialOracle(m, n), `m=${m} n=${n}`))
})
