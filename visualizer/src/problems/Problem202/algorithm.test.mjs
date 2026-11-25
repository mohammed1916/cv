import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: iterate the digit-square map a fixed number of times and test for 1.
// Every non-happy sequence falls into the cycle 4 -> 16 -> 37 -> 58 -> 89 -> 145 -> 42 -> 20 -> 4,
// and the map sends any n up to 2^31 - 1 to at most 810 in one step, so 1000 steps is enough.
function oracle(n) {
  let x = n
  for (let step = 0; step < 1000; step++) {
    if (x === 1) return true
    x = String(x).split('').reduce((total, d) => total + Number(d) ** 2, 0)
  }
  return x === 1
}

test('solver agrees with the bounded-iteration oracle for 1 to 3000 and some large values', () => {
  for (let n = 1; n <= 3000; n++) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
  for (const n of [2147483647, 1000000007, 999999999, 1234567890]) {
    assert.equal(buildTrace(parseInput(String(n))).result, oracle(n), `n=${n}`)
  }
})

test('known presets: 989 and 82 are happy, 116 is not, 1 is happy', () => {
  assert.equal(buildTrace(parseInput('989')).result, true)
  assert.equal(buildTrace(parseInput('82')).result, true)
  assert.equal(buildTrace(parseInput('116')).result, false)
  assert.equal(buildTrace(parseInput('1')).result, true)
})

test('parseInput enforces whole numbers in 1..2^31 - 1', () => {
  assert.equal(parseInput('19'), 19)
  assert.throws(() => parseInput('0'), /1 <= n/)
  assert.throws(() => parseInput(String(2 ** 31)), /2\^31 - 1/)
  assert.throws(() => parseInput('2.5'), /whole number/)
  assert.throws(() => parseInput('abc'), /whole number/)
})

test('frames name known phases and pseudocode lines, and every repeat is shown in the seen set', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const n of [1, 19, 116]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(String(n))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).cycle, !run.result)
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('116')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [1, 2, 7, 19, 82, 116, 989, 1000, 2147483647, 1234567890]
  for (let n = 3000; n < 3050; n++) inputs.push(n)
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_happy(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
