import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, largestDivisibleSubset, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle 1 (small inputs): try every subset and keep the largest one that is a divisor chain.
function bruteSize(nums) {
  const sorted = [...nums].sort((a, b) => a - b)
  let best = 0
  for (let mask = 1; mask < 1 << sorted.length; mask++) {
    const picked = sorted.filter((_, index) => mask & (1 << index))
    if (picked.every((value, index) => index === 0 || value % picked[index - 1] === 0)) best = Math.max(best, picked.length)
  }
  return best
}

// Independent oracle 2 (larger inputs): longest chain STARTING at each value, computed top-down with memoisation.
function topDownSize(nums) {
  const sorted = [...nums].sort((a, b) => a - b)
  const memo = new Map()
  const longestFrom = index => {
    if (memo.has(index)) return memo.get(index)
    let best = 1
    for (let next = index + 1; next < sorted.length; next++) {
      if (sorted[next] % sorted[index] === 0) best = Math.max(best, 1 + longestFrom(next))
    }
    memo.set(index, best)
    return best
  }
  let best = 0
  for (let index = 0; index < sorted.length; index++) best = Math.max(best, longestFrom(index))
  return best
}

function isDivisibleChain(chain) {
  return chain.every((value, index) => index === 0 || value % chain[index - 1] === 0)
}

function sampleSets() {
  let seed = 777
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const sets = []
  for (let k = 0; k < 250; k++) {
    const length = 1 + Math.floor(next() * 9)
    const pool = new Set()
    while (pool.size < length) pool.add(1 + Math.floor(next() * 40))
    sets.push([...pool])
  }
  return sets
}

test('small deterministic sets match the brute-force subset oracle', () => {
  for (const nums of sampleSets()) {
    const chain = largestDivisibleSubset(nums)
    assert.ok(isDivisibleChain(chain), `not a chain: ${JSON.stringify(chain)} for ${JSON.stringify(nums)}`)
    assert.equal(chain.length, bruteSize(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('larger sets match the top-down oracle size, and the chain is a valid subset', () => {
  let seed = 99
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  for (let k = 0; k < 40; k++) {
    const pool = new Set()
    while (pool.size < 200) pool.add(1 + Math.floor(next() * 5000))
    const nums = [...pool]
    const chain = largestDivisibleSubset(nums)
    assert.ok(isDivisibleChain(chain))
    assert.ok(chain.every(value => nums.includes(value)))
    assert.equal(chain.length, topDownSize(nums))
  }
})

test('traces agree with the solver on presets and the trace matches the stored result', () => {
  const presets = [[2, 3, 4, 6, 8, 12, 24, 48], [5, 7, 11, 13], [3, 9, 27, 81], [17], [1, 2, 4, 8, 16]]
  for (const nums of presets) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual(run.result, largestDivisibleSubset(nums))
    assert.equal(run.result.length, bruteSize(nums))
  }
})

test('rejects non-distinct, out-of-range and malformed input', () => {
  assert.throws(() => parseInput('[1,1]'), /distinct/)
  assert.throws(() => parseInput('[0]'), /1 to 2 × 10\^9/)
  assert.throws(() => parseInput('[2000000001]'), /1 to 2 × 10\^9/)
  assert.throws(() => parseInput('[]'), /between 1 and 1000/)
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('the visual limit is enforced by the trace only, and the solver still handles longer input', () => {
  const long = Array.from({ length: VISUAL_LIMIT + 1 }, (_, index) => index + 1)
  assert.throws(() => buildTrace(long), /Visual limit/)
  assert.equal(largestDivisibleSubset(long).length, topDownSize(long))
})

test('frames name known phases and existing pseudocode lines, and the last frame has the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[], [17], [1, 2, 4, 8], [3, 6, 2, 12, 4, 24]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.deepEqual(run.frames.at(-1).result, largestDivisibleSubset(nums))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 3, 6, 12]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the solver on representative inputs', () => {
  const inputs = [[], [17], [1, 2, 4, 8], [2, 3, 4, 6, 8, 12, 24, 48], [5, 7, 11, 13], [3, 9, 27, 81], [1, 2, 3, 4, 6, 12, 36]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([largestDivisibleSubset(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => {
    assert.equal(results[index].length, largestDivisibleSubset(nums).length, `nums=${JSON.stringify(nums)}`)
    assert.ok(isDivisibleChain(results[index]), `python chain not valid for ${JSON.stringify(nums)}`)
  })
})
