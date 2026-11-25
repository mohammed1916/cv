import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a plain set membership check, with no sign marking.
function oracle(nums) {
  const present = new Set(nums)
  const missing = []
  for (let value = 1; value <= nums.length; value++) if (!present.has(value)) missing.push(value)
  return missing
}

// Deterministic sample: random arrays with values 1..n, so repeats and gaps both occur.
function sampleArrays(count) {
  let seed = 20260448
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  return Array.from({ length: count }, () => {
    const n = 1 + Math.floor(next() * 10)
    return Array.from({ length: n }, () => 1 + Math.floor(next() * n))
  })
}

test('random arrays with values in 1..n match the membership oracle', () => {
  for (const nums of sampleArrays(300)) {
    assert.deepEqual(buildTrace(nums).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('authored inputs match the oracle and the input array is not changed', () => {
  const inputs = [[8, 3, 5, 8, 2, 6, 3, 9, 1, 5], [4, 1, 3, 2], [2, 2], [1]]
  for (const nums of inputs) {
    const copy = [...nums]
    assert.deepEqual(buildTrace(nums).result, oracle(nums))
    assert.deepEqual(nums, copy)
  }
})

test('rejects malformed input and values outside 1..n', () => {
  assert.throws(() => parseInput('[0]'), /from 1 to 1/)
  assert.throws(() => parseInput('[3,1]'), /from 1 to 2/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[]'), /1 to 100000/)
  assert.throws(() => parseInput('x'), /JSON/)
})

test('frames name known phases and existing pseudocode lines, and each frame holds its own copy', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([4, 3, 2, 7, 8, 2, 3, 1]))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).result, run.result)
  const first = run.frames[1].cells
  run.frames[run.frames.length - 1].cells[0] = 99
  assert.notEqual(first[0], 99)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 2, 1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = sampleArrays(60)
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([find_disappeared_numbers(list(c)) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
