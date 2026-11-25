import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: parse both strings as BigInt values and print the sum in base 2.
const oracle = (a, b) => (BigInt(`0b${a}`) + BigInt(`0b${b}`)).toString(2)

const CASES = [
  ['11010110101', '101111011'], ['11111111', '1'], ['0', '1011010'], ['0', '0'], ['100000001', '11'],
  ['1', '1'], ['10', '10'], ['1111', '1'], ['1', '1111'], ['101', '1'], ['1000000000000000', '1'],
]

test('the column walk agrees with the BigInt oracle on representative inputs', () => {
  for (const [a, b] of CASES) {
    assert.equal(buildTrace(parseInput(`${a} ${b}`)).result, oracle(a, b), `a=${a} b=${b}`)
  }
})

test('every pair of strings up to three bits agrees with the oracle', () => {
  const strings = ['0', '1', '10', '11', '100', '101', '110', '111']
  for (const a of strings) {
    for (const b of strings) {
      assert.equal(buildTrace({ a, b }).result, oracle(a, b), `a=${a} b=${b}`)
    }
  }
})

test('parseInput enforces the official alphabet, length and leading-zero rules', () => {
  assert.deepEqual(parseInput('101 11'), { a: '101', b: '11' })
  assert.throws(() => parseInput('101'), /separated by a space/)
  assert.throws(() => parseInput('12 1'), /only the characters 0 and 1/)
  assert.throws(() => parseInput('01 1'), /leading zero/)
  assert.throws(() => parseInput(`${'1'.repeat(10001)} 1`), /between 1 and 10000/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [a, b] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ a, b }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    // Each frame stores its own result text, so earlier frames never show later bits.
    const lengths = run.frames.map(frame => frame.result.length)
    assert.deepEqual(lengths, [...lengths].sort((x, y) => x - y))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(CASES.flatMap(([a, b]) => buildTrace({ a, b }).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([add_binary(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach(([a, b], index) => assert.equal(results[index], oracle(a, b), `a=${a} b=${b}`))
})
