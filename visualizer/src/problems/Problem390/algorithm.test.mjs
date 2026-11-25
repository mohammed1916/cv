import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle 1: literally simulate the alternating removals on an explicit list.
function listOracle(n) {
  let row = Array.from({ length: n }, (_, i) => i + 1)
  let left = true
  while (row.length > 1) {
    const gone = new Set()
    if (left) for (let i = 0; i < row.length; i += 2) gone.add(i)
    else for (let i = row.length - 1; i >= 0; i -= 2) gone.add(i)
    row = row.filter((_, i) => !gone.has(i))
    left = !left
  }
  return row[0]
}

// Independent oracle 2: a recursion on the survivor's position in the half-size row.
function recursiveOracle(n, left = true) {
  if (n === 1) return 1
  const inner = recursiveOracle(Math.floor(n / 2), !left)
  return left || n % 2 === 1 ? 2 * inner : 2 * inner - 1
}

test('every n up to 500 matches the list simulation', () => {
  for (let n = 1; n <= 500; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, listOracle(n), `n=${n}`)
  }
})

test('large n matches the recursive oracle', () => {
  const values = [1000, 4096, 65535, 99999, 123456789, 999999999, 1000000000]
  for (const n of values) {
    assert.equal(buildTrace(parseInput(String(n))).result, recursiveOracle(n), `n=${n}`)
  }
})

test('presets from the local examples and the survivor of 73 and 64', () => {
  assert.equal(buildTrace(parseInput('73')).result, listOracle(73))
  assert.equal(buildTrace(parseInput('64')).result, listOracle(64))
  assert.equal(buildTrace(parseInput('1')).result, 1)
  assert.equal(buildTrace(parseInput('19')).result, listOracle(19))
})

test('rejects values outside the official range and non-numbers', () => {
  assert.throws(() => parseInput('0'), /between 1 and/)
  assert.throws(() => parseInput('1000000001'), /between 1 and/)
  assert.throws(() => parseInput('abc'), /whole number/)
  assert.throws(() => parseInput('-4'), /whole number/)
})

test('frames name known phases and pseudocode lines; visual rows match the head', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 2, 9, 19, 64]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.frames.at(-1).phase, 'complete')
    for (const frame of run.frames) {
      if (frame.row) {
        assert.ok(frame.row.length <= n)
        assert.ok(frame.row.length === frame.remaining, `n=${n} remaining mismatch`)
      }
    }
  }
  // Above the visual limit the row is not drawn, but the head and step still track the survivor.
  const big = buildTrace(parseInput('1000'))
  assert.ok(big.frames.every(frame => frame.row === null))
  assert.equal(big.result, recursiveOracle(1000))
})

test('Python solution agrees with the oracle (skipped when python3 is absent)', () => {
  const inputs = [1, 2, 3, 9, 19, 64, 73, 100, 1000, 65535, 123456789, 1000000000]
  const script = `${python}\nimport json,sys\nprint(json.dumps([last_remaining(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((n, index) => {
    assert.equal(results[index], n <= 5000 ? listOracle(n) : recursiveOracle(n), `n=${n}`)
  })
})
