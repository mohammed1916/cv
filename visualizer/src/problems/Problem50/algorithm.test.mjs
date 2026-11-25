import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: multiply x by itself |n| times (small n), or use the engine's Math.pow.
// Both differ from binary exponentiation, so agreement is meaningful.
function oracle(x, n) {
  if (Math.abs(n) <= 80) {
    let product = 1
    for (let i = 0; i < Math.abs(n); i++) product *= x
    return n < 0 ? 1 / product : product
  }
  return Math.pow(x, n)
}

function close(actual, expected) {
  if (Number.isNaN(expected)) return Number.isNaN(actual)
  if (!Number.isFinite(expected)) return actual === expected
  return Math.abs(actual - expected) <= 1e-9 * Math.max(1, Math.abs(expected))
}

const PRESETS = [[1.25, 13], [2, -7], [7.5, 0], [-3, 5], [-3, 6], [0, 9], [2, 10], [1.5, -3], [-1, 2147483647], [0.5, -2147483648]]

test('binary exponentiation matches the multiplication oracle on the authored presets and boundary cases', () => {
  for (const [x, n] of PRESETS) {
    const run = buildTrace(parseInput(`${x} ${n}`))
    assert.ok(close(run.result, oracle(x, n)), `x=${x} n=${n}: got ${run.result}, expected ${oracle(x, n)}`)
  }
})

test('many small exponents agree with the oracle', () => {
  const bases = [2, -2, 0.5, -1.5, 1.1, 3, -0.25, 10]
  for (const x of bases) {
    for (let n = -20; n <= 20; n++) {
      const run = buildTrace(parseInput(`${x} ${n}`))
      assert.ok(close(run.result, oracle(x, n)), `x=${x} n=${n}`)
    }
  }
})

test('rejects values outside the official constraints', () => {
  assert.throws(() => parseInput('100 2'), /-100 < x < 100/)
  assert.throws(() => parseInput('-100 2'), /-100 < x < 100/)
  assert.throws(() => parseInput('2 1.5'), /integer/)
  assert.throws(() => parseInput(`2 ${2 ** 31}`), /2\^31/)
  assert.throws(() => parseInput(`2 ${-(2 ** 31) - 1}`), /2\^31/)
  assert.throws(() => parseInput('0 -1'), /undefined/)
  assert.throws(() => parseInput('2'), /separated/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [x, n] of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${x} ${n}`)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    // Snapshots are independent: each frame keeps its own trail copy.
    assert.ok(run.frames.every(frame => Array.isArray(frame.trail)))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('2 10')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  // JSON has no Infinity, so non-finite results are sent as the strings "inf" and "-inf".
  const script = `${python}\nimport json,sys\n`
    + `def enc(v):\n    return 'inf' if v == float('inf') else '-inf' if v == float('-inf') else v\n`
    + `print(json.dumps([enc(my_pow(x, n)) for x, n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PRESETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out).map(v => v === 'inf' ? Infinity : v === '-inf' ? -Infinity : v)
  PRESETS.forEach(([x, n], index) => {
    assert.ok(close(results[index], oracle(x, n)), `x=${x} n=${n}: python gave ${results[index]}`)
  })
})
