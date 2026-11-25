import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a positive integer is a power of three exactly when it equals 3^k for some k.
// The powers are listed up to the largest value the constraint allows.
const POWERS = new Set()
for (let p = 1; p <= 2 ** 31 - 1; p *= 3) POWERS.add(p)
const oracle = n => n > 0 && POWERS.has(n)

// Dense small range plus every power of three and its neighbours, and the int32 extremes.
const samples = () => {
  const values = []
  for (let n = -60; n <= 400; n++) values.push(n)
  for (let p = 1; p <= 2 ** 31 - 1; p *= 3) values.push(p - 1, p, p + 1)
  values.push(-(2 ** 31), 2 ** 31 - 1)
  return values.filter(n => n >= -(2 ** 31) && n <= 2 ** 31 - 1)
}

test('every sampled n agrees with the power-of-three oracle', () => {
  for (const n of samples()) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('accepts the JSON preset shape and rejects out-of-range or non-integer input', () => {
  assert.equal(parseInput('{"n": 27}'), 27)
  assert.throws(() => parseInput('{"n": 2.5}'), /integer/)
  assert.throws(() => parseInput('{"n": 2147483648}'), /2\^31/)
  assert.throws(() => parseInput('{"n": -2147483649}'), /2\^31/)
})

test('frames name known phases and existing pseudocode lines, and history only shrinks by division', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [-3, 0, 1, 9, 27, 6561, 6562]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, oracle(n))
    for (const frame of run.frames) {
      if (n > 0) assert.ok(frame.history.every((value, index) => index === 0 || value === frame.history[index - 1] / 3))
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(27).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on sampled and boundary inputs', () => {
  const inputs = samples()
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_power_of_three(n) for n in json.load(sys.stdin)]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { input: JSON.stringify(inputs), encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((n, index) => assert.equal(results[index], oracle(n), `n=${n}`))
})
