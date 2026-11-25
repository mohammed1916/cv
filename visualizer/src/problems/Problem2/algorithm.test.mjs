import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: read each digit list as a BigInt (least significant digit first), add, and write the sum back.
// The list keeps the length of the longer input, plus one digit when the sum is longer (zeros are kept as written).
function oracle(l1, l2) {
  const toBig = list => BigInt([...list].reverse().join('') || '0')
  const sum = [...(toBig(l1) + toBig(l2)).toString()].reverse().map(Number)
  const width = Math.max(l1.length, l2.length)
  return Array.from({ length: Math.max(width, sum.length) }, (_, i) => sum[i] ?? 0)
}

const solve = (l1, l2) => buildTrace({ l1, l2 }).result

test('sample-style lists give the expected digits', () => {
  assert.deepEqual(solve([2, 4, 3], [5, 6, 4]), [7, 0, 8])
  assert.deepEqual(solve([0], [0]), [0])
})

test('carry chains and unequal lengths match the BigInt oracle', () => {
  const cases = [
    [[9, 9, 9, 9, 9], [1]],
    [[9], [9]],
    [[7, 9, 9, 4, 8, 6, 2], [8, 6, 5, 9]],
    [[1, 2, 3], [0, 0, 0, 0, 0, 7]],
    [[5], [5, 5, 5, 5]],
  ]
  for (const [l1, l2] of cases) assert.deepEqual(solve(l1, l2), oracle(l1, l2), JSON.stringify([l1, l2]))
})

test('random digit lists match the oracle', () => {
  let state = 11
  const rand = m => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state % m }
  const list = () => Array.from({ length: 1 + rand(12) }, () => rand(10))
  for (let t = 0; t < 400; t++) {
    const l1 = list()
    const l2 = list()
    assert.deepEqual(solve(l1, l2), oracle(l1, l2), JSON.stringify([l1, l2]))
  }
})

test('frames pass the shared workspace checks and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ l1: [9, 9], l2: [1] }))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.result, [0, 0, 1])
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('invalid input is rejected with a readable message', () => {
  assert.throws(() => parseInput('[1,2]'), /object/)
  assert.throws(() => parseInput('{"l1":[],"l2":[1]}'), /l1 is a list/)
  assert.throws(() => parseInput('{"l1":[1,10],"l2":[1]}'), /digits 0 to 9/)
  assert.throws(() => parseInput(JSON.stringify({ l1: Array(21).fill(1), l2: [1] })), /drawing limit/)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[[2, 4, 3], [5, 6, 4]], [[9, 9, 9], [1]], [[0], [0]], [[1], [9, 9]]]
  const script = `${python}\nimport json,sys\nprint(json.dumps(add_two_numbers(*json.loads(sys.argv[1]))))`
  for (const [l1, l2] of cases) {
    let out
    try {
      out = execFileSync('python3', ['-c', script, JSON.stringify([l1, l2])], { encoding: 'utf8' })
    } catch (error) {
      if (error.code === 'ENOENT') return // python3 is unavailable on this machine
      throw error
    }
    assert.deepEqual(JSON.parse(out), oracle(l1, l2), JSON.stringify([l1, l2]))
  }
})
