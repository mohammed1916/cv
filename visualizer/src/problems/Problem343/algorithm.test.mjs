import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every partition of n into at least two positive parts.
function oracle(n) {
  let best = 0
  const visit = (remaining, minPart, parts, product) => {
    if (remaining === 0) {
      if (parts >= 2) best = Math.max(best, product)
      return
    }
    for (let part = minPart; part <= remaining; part++) {
      visit(remaining - part, part, parts + 1, product * part)
    }
  }
  visit(n, 1, 0, 1)
  return best
}

test('solver trace result matches the partition-enumeration oracle for n = 2..22', () => {
  for (let n = 2; n <= 22; n++) {
    const run = buildTrace(parseInput(String(n)))
    assert.equal(run.result, oracle(n), `n=${n}`)
  }
})

test('known values from the statement examples hold in the trace', () => {
  assert.equal(buildTrace(2).result, 1)
  assert.equal(buildTrace(10).result, 36)
})

test('rejects non-integers and values outside the official range', () => {
  assert.throws(() => parseInput('x'), /single integer/)
  assert.throws(() => parseInput('1'), /between 2 and 58/)
  assert.throws(() => parseInput('59'), /between 2 and 58/)
})

test('frames name known phases and existing pseudocode lines, and the last frame has dp[n]', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [2, 4, 10, 11, 14, 58]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.dp[n], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(14).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [2, 3, 4, 5, 10, 11, 14, 20]
  const script = `${python}\nimport json,sys\nprint(json.dumps([Solution().integerBreak(n) for n in json.loads(sys.argv[1])]))`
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
