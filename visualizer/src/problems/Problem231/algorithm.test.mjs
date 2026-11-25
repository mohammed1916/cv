import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: repeatedly halve; a positive number is a power of two when every
// division by two is exact down to 1. This shares no bit arithmetic with the solver.
function oracle(n) {
  if (n <= 0) return false
  let value = n
  while (value % 2 === 0) value /= 2
  return value === 1
}

test('solver matches the halving oracle for small values and boundary values', () => {
  const values = []
  for (let n = -40; n <= 5000; n++) values.push(n)
  values.push(2 ** 30, 2 ** 30 - 1, 2 ** 30 + 1, 2 ** 31 - 1, -(2 ** 31), 1 << 30, 3 * 2 ** 29)
  for (const n of values) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('rejects malformed input and out-of-range values', () => {
  assert.throws(() => parseInput('abc'), /single integer/)
  assert.throws(() => parseInput('1.5'), /single integer/)
  assert.throws(() => parseInput('2147483648'), /between/)
  assert.throws(() => parseInput('-2147483649'), /between/)
})

test('frames name known phases and existing pseudocode lines; the bit pass covers every bit', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [4096, 4095, 1, 0, -16]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.result, oracle(n))
    if (n > 0) {
      const bitFrames = run.frames.filter(frame => frame.phase === 'and-bit')
      assert.equal(bitFrames.length, n.toString(2).length)
      assert.equal(run.frames.at(-1).andValue, n & (n - 1))
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(4096).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [-16, 0, 1, 2, 3, 4, 6, 4095, 4096, 4097, 2 ** 30, 2 ** 31 - 1, -(2 ** 31)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_power_of_two(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
