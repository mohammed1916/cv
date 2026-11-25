import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: start from the floating-point square root and correct it with exact BigInt
// comparisons, so no binary search is involved.
function oracle(x) {
  const X = BigInt(x)
  let r = Math.floor(Math.sqrt(x))
  while (BigInt(r) * BigInt(r) > X) r--
  while ((BigInt(r) + 1n) * (BigInt(r) + 1n) <= X) r++
  return r
}

const CASES = [0, 1, 2, 3, 4, 8, 9, 15, 16, 17, 1368, 1369, 1370, 73548, 99, 100, 101, 2147395599, 2147395600, 2147483647]

test('every x from 0 to 3000 agrees with the oracle', () => {
  for (let x = 0; x <= 3000; x++) {
    assert.equal(buildTrace(x).result, oracle(x), `x=${x}`)
  }
})

test('representative and boundary inputs agree with the oracle', () => {
  for (const x of CASES) assert.equal(buildTrace(x).result, oracle(x), `x=${x}`)
})

test('parseInput enforces the official range and format', () => {
  assert.equal(parseInput('0'), 0)
  assert.equal(parseInput('2147483647'), 2147483647)
  assert.throws(() => parseInput('-1'), /non-negative/)
  assert.throws(() => parseInput('2.5'), /whole number/)
  assert.throws(() => parseInput('2147483648'), /at most 2\^31 - 1/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const x of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(x))
    const last = run.frames.at(-1)
    assert.equal(last.done, true)
    assert.equal(last.result, run.result)
    // Each frame keeps its own copy of the tested midpoints.
    assert.equal(new Set(run.frames.map(frame => frame.tried)).size, run.frames.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(CASES.flatMap(x => buildTrace(x).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([Solution().mySqrt(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((x, index) => assert.equal(results[index], oracle(x), `x=${x}`))
})
