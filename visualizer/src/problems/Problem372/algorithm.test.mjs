import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: square-and-multiply over the exponent as one BigInt, not the digit-by-digit method.
function oracle(base, digits) {
  const modulus = 1337n
  let exponent = BigInt(digits.join(''))
  let b = BigInt(base) % modulus
  let r = 1n
  while (exponent > 0n) {
    if (exponent & 1n) r = (r * b) % modulus
    b = (b * b) % modulus
    exponent >>= 1n
  }
  return Number(r)
}

const CASES = [
  [47, [1, 2, 3, 4]],
  [29, [0]],
  [1, [9, 8, 7]],
  [1337, [2, 5]],
  [2, [3]],
  [2, [1, 0]],
  [2147483647, [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9]],
  [3, [0, 0, 0]],
  [1000, [1, 0, 0, 0, 0]],
]

test('digit-by-digit trace matches the BigInt oracle on representative cases', () => {
  for (const [base, digits] of CASES) {
    const run = buildTrace({ base, digits })
    assert.equal(run.result, oracle(base, digits), `base=${base} digits=${digits}`)
  }
})

test('a deterministic sweep of small bases and digit strings matches the oracle', () => {
  for (let base = 1; base <= 40; base += 3) {
    for (let length = 1; length <= 3; length++) {
      for (let seed = 0; seed < 10; seed++) {
        const digits = Array.from({ length }, (_, k) => (seed * 7 + k * 3 + base) % 10)
        if (length > 1 && digits[0] === 0) digits[0] = 1
        assert.equal(buildTrace({ base, digits }).result, oracle(base, digits), `base=${base} digits=${digits}`)
      }
    }
  }
})

test('parseInput accepts the authored text forms and rejects official-constraint violations', () => {
  assert.deepEqual(parseInput('47 ; 1,2,3,4'), { base: 47, digits: [1, 2, 3, 4] })
  assert.deepEqual(parseInput('47 ; 1234'), { base: 47, digits: [1, 2, 3, 4] })
  assert.deepEqual(parseInput('2;[3]'), { base: 2, digits: [3] })
  assert.throws(() => parseInput('0 ; 1'), /between 1 and 2/)
  assert.throws(() => parseInput('2147483648 ; 1'), /between 1 and 2/)
  assert.throws(() => parseInput('2 ; 1,10'), /single digit/)
  assert.throws(() => parseInput('2 ; 0,1'), /leading zeros/)
  assert.throws(() => parseInput('2'), /semicolon/)
  assert.throws(() => parseInput('2 ; '), /at least one/)
  assert.throws(() => parseInput(`2 ; ${'1'.repeat(2001)}`), /at most 2000/)
})

test('frames name known phases and existing pseudocode lines, and each frame is a complete snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [base, digits] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ base, digits }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    // Snapshot independence: processed arrays only grow across frames and never reference a later state.
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.processed.length >= previous)
      assert.ok(frame.processed.length <= digits.length)
      previous = frame.processed.length
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ base: 2, digits: [7, 9] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = CASES.map(([base, digits]) => [base, digits])
  const script = `${python}\nimport json,sys\nprint(json.dumps([super_pow(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([base, digits], index) => assert.equal(results[index], oracle(base, digits), `base=${base} digits=${digits}`))
})
