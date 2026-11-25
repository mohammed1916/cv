import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, getSum, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle for the official range: ordinary integer addition.
const oracle = (a, b) => a + b

// Independent oracle for any 32-bit pair: BigInt addition wrapped to a signed 32-bit integer.
const wrap32 = (a, b) => Number(BigInt.asIntN(32, BigInt(a) + BigInt(b)))

function samplePairs() {
  const pairs = [[0, 0], [1, 1], [-1, 1], [-1000, 1000], [1000, 1000], [-1000, -1000], [0, -1], [127, 65], [-37, 19], [-83, 83], [-24, -39], [0, 57]]
  let seed = 5150
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  for (let k = 0; k < 1500; k++) {
    pairs.push([Math.floor(next() * 2001) - 1000, Math.floor(next() * 2001) - 1000])
  }
  return pairs
}

test('sampled pairs in the official range match ordinary addition through the trace', () => {
  for (const [a, b] of samplePairs()) {
    const run = buildTrace(parseInput(`${a}, ${b}`))
    assert.equal(run.result, oracle(a, b), `a=${a} b=${b}`)
  }
})

test('the 32-bit solver matches the BigInt wrap oracle for random int32 pairs', () => {
  let seed = 8080
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const int32 = () => Math.floor(next() * 4294967296) - 2147483648
  for (let k = 0; k < 3000; k++) {
    const a = int32()
    const b = int32()
    assert.equal(getSum(a, b), wrap32(a, b), `a=${a} b=${b}`)
  }
  assert.equal(getSum(2147483647, 1), -2147483648)
})

test('boundary and special pairs are correct', () => {
  assert.equal(buildTrace({ a: -1000, b: 1000 }).result, 0)
  assert.equal(buildTrace({ a: 0, b: 57 }).result, 57)
  assert.equal(buildTrace({ a: -24, b: -39 }).result, -63)
})

test('rejects text that is not two integers and values outside the official range', () => {
  assert.throws(() => parseInput('5'), /Enter two integers/)
  assert.throws(() => parseInput('a, b'), /Enter two integers/)
  assert.throws(() => parseInput('1001, 2'), /between -1000 and 1000/)
  assert.throws(() => parseInput('0, -1001'), /between -1000 and 1000/)
  assert.deepEqual(parseInput('-37 19'), { a: -37, b: 19 })
})

test('frames name known phases and existing pseudocode lines, and the last frame has the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [a, b] of [[127, 65], [-37, 19], [-83, 83], [0, 57]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ a, b }))
    assert.equal(run.frames.at(-1).result, oracle(a, b))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ a: 127, b: 65 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const pairs = [[127, 65], [-37, 19], [-83, 83], [-24, -39], [0, 57], [-1000, 1000], [1000, 1000], [-1000, -1000], [0, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([getSum(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(pairs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  pairs.forEach(([a, b], index) => assert.equal(results[index], oracle(a, b), `a=${a} b=${b}`))
})
