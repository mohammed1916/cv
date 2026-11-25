import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: repeatedly divide by four while the number stays divisible.
function oracle(n) {
  if (n <= 0) return false
  let m = n
  while (m % 4 === 0) m /= 4
  return m === 1
}

function sampleValues() {
  const values = []
  for (let n = -300; n <= 1200; n++) values.push(n)
  for (let e = 0; e <= 30; e++) {
    values.push(2 ** e, 2 ** e - 1, 2 ** e + 1, -(2 ** e))
  }
  values.push(2 ** 31 - 1, -(2 ** 31), 0x55555555, 0x40000000, 0x20000000)
  return [...new Set(values)].filter(n => n >= -(2 ** 31) && n <= 2 ** 31 - 1)
}

test('solver trace verdict matches the repeated-division oracle', () => {
  for (const n of sampleValues()) {
    const run = buildTrace(parseInput(String(n)))
    assert.equal(run.result, oracle(n), `n=${n}`)
  }
})

test('rejects non-integers and values outside the official range', () => {
  assert.throws(() => parseInput('abc'), /single integer/)
  assert.throws(() => parseInput('1.5'), /single integer/)
  assert.throws(() => parseInput(String(2 ** 31)), /between/)
  assert.throws(() => parseInput(String(-(2 ** 31) - 1)), /between/)
})

test('frames name known phases and existing pseudocode lines, and the last frame has the verdict', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1024, 128, 1025, 0, 1, -16, 2 ** 30]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(n))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'result')
    assert.equal(last.verdict, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set([1024, 128, 1025, 0].flatMap(n => buildTrace(n).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [0, 1, 4, 16, 64, 128, 1024, 1025, -4, 5, 2 ** 30, 2 ** 31 - 1, -(2 ** 31)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_power_of_four(n) for n in json.loads(sys.argv[1])]))`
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
