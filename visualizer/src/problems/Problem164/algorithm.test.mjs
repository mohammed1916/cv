import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort a copy and take the largest difference between neighbours.
function oracle(nums) {
  if (nums.length < 2) return 0
  const sorted = [...nums].sort((a, b) => a - b)
  let best = 0
  for (let i = 1; i < sorted.length; i++) best = Math.max(best, sorted[i] - sorted[i - 1])
  return best
}

function sampleArrays() {
  let seed = 41
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  const arrays = [
    [3, 6, 9, 1], [10], [7, 7, 7, 7], [4, 9, 14, 19, 24], [2, 31], [0, 1000],
    [500, 500, 500], [1, 2, 3, 1000], [0, 2, 3, 5], [0, 1, 5, 6],
    [19, 3, 47, 8, 22, 61, 24, 9], [817, 951, 821, 503, 829, 756, 676, 168, 722, 338, 562, 55, 167, 6, 832, 999],
  ]
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + (next() % 30)
    const range = 1 + (next() % 1000)
    arrays.push(Array.from({ length }, () => next() % (range + 1)))
  }
  return arrays
}

test('matches the sort-and-compare oracle, including the bucket-count edge case [0,2,3,5]', () => {
  for (const nums of sampleArrays()) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('rejects inputs outside the official constraints and the labelled visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[]'), /between 1 and 100000/)
  assert.throws(() => parseInput('[-1]'), /0 to 10\^9/)
  assert.throws(() => parseInput('[1000000001]'), /0 to 10\^9/)
  assert.throws(() => parseInput('[1.5]'), /0 to 10\^9/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 65 }, (_, i) => i))), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[17], [3, 6, 9, 1], [1, 2, 3, 1000]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.equal(run.result, oracle(nums))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([19, 3, 47, 8, 22, 61, 24, 9]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = sampleArrays().slice(0, 25)
  const script = `${python}\nimport json,sys\nprint(json.dumps([maximum_gap(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
