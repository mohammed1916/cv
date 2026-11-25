import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle 1: AND of every integer in the range (exact, only for short ranges).
function bruteAnd(left, right) {
  let acc = left
  for (let x = left + 1; x <= right; x++) acc &= x
  return acc
}

// Independent oracle 2 (BigInt, valid for any range): keep the bits above the highest bit
// where left and right differ, and clear everything below it.
function prefixOracle(left, right) {
  const L = BigInt(left)
  const R = BigInt(right)
  if (L === R) return Number(L)
  const differ = (L ^ R).toString(2).length
  return Number((L >> BigInt(differ)) << BigInt(differ))
}

test('solver matches brute force on short ranges, including ranges crossing powers of two', () => {
  const cases = [[0, 0], [0, 1], [5, 7], [511, 512], [600, 639], [73, 73], [0, 127], [1, 300], [1000, 1200]]
  for (const [l, r] of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify([l, r]))).result, bruteAnd(l, r), `[${l}, ${r}]`)
  }
})

test('solver matches the BigInt prefix oracle on large ranges up to 2^31 - 1', () => {
  const max = 2 ** 31 - 1
  const cases = [[0, max], [max, max], [max - 1, max], [1 << 30, max], [123456789, 987654321], [2147483600, max], [1, 2], [2 ** 20, 2 ** 20 + 1000]]
  for (const [l, r] of cases) {
    assert.equal(buildTrace(parseInput(JSON.stringify([l, r]))).result, prefixOracle(l, r), `[${l}, ${r}]`)
  }
})

test('parseInput enforces official range and integer rules', () => {
  assert.deepEqual(parseInput('[3, 9]'), [3, 9])
  assert.throws(() => parseInput('[9, 3]'), /0 <= left <= right/)
  assert.throws(() => parseInput('[-1, 3]'), /0 <= left/)
  assert.throws(() => parseInput(`[0, ${2 ** 31}]`), /2\^31 - 1/)
  assert.throws(() => parseInput('[1.5, 2]'), /integers/)
  assert.throws(() => parseInput('[1]'), /exactly two/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of ['[600,639]', '[73,73]', '[0,127]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.ok(run.frames.at(-1).message.includes(String(run.result)))
  }
})

test('every pseudocode line used in a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('[600,639]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracles', () => {
  const cases = [[600, 639], [511, 512], [73, 73], [0, 127], [0, 2147483647], [123456789, 987654321], [5, 7], [1000, 1200]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([range_bitwise_and(l, r) for l, r in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(([l, r]) => prefixOracle(l, r)))
})
