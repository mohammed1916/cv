import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: simulate the switching directly. Round r toggles every bulb whose number is a
// multiple of r, and the answer is the number of bulbs still ON. Only for small n.
function oracle(n) {
  const on = Array(n + 1).fill(false)
  for (let round = 1; round <= n; round += 1) {
    for (let bulb = round; bulb <= n; bulb += round) on[bulb] = !on[bulb]
  }
  return on.slice(1).filter(Boolean).length
}

test('every n from 0 to 400 matches the round-by-round simulation', () => {
  for (let n = 0; n <= 400; n += 1) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('rejects non-integers, negatives, and values above the official maximum', () => {
  assert.throws(() => parseInput(''), /whole number/)
  assert.throws(() => parseInput('-3'), /whole number/)
  assert.throws(() => parseInput('2.5'), /whole number/)
  assert.throws(() => parseInput('1000000001'), /1,000,000,000/)
  assert.equal(buildTrace(parseInput('1000000000')).result, 31622)
})

test('frames use known phases, valid pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(63))
  assert.equal(run.result, 7)
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).ans, run.result)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [0, 1, 2, 3, 4, 9, 10, 63, 64, 100, 250]
  const script = `${python}\nimport json,sys\nprint(json.dumps([bulb_switcher(x) for x in json.loads(sys.argv[1])]))`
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
