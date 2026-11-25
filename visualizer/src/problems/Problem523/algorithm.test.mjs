import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subarray of length >= 2 and test its sum directly.
function oracle(nums, k) {
  for (let start = 0; start < nums.length; start++) {
    let sum = 0
    for (let end = start; end < nums.length; end++) {
      sum += nums[end]
      if (end - start + 1 >= 2 && (k === 0 ? sum === 0 : sum % k === 0)) return true
    }
  }
  return false
}

function generator(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('random small arrays match the brute-force subarray oracle', () => {
  const random = generator(523)
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + Math.floor(random() * 9)
    const nums = Array.from({ length }, () => Math.floor(random() * 8))
    const k = Math.floor(random() * 8) + 1
    assert.equal(buildTrace(parseInput(JSON.stringify({ nums, k }))).result, oracle(nums, k), `nums=${nums} k=${k}`)
  }
})

test('a single-element subarray never counts, even when it is divisible by k', () => {
  assert.equal(buildTrace(parseInput('{"nums":[14],"k":7}')).result, false)
  assert.equal(buildTrace(parseInput('{"nums":[7,3],"k":7}')).result, false)
})

test('the first index of each remainder is kept so long gaps are found', () => {
  // Remainders: 0(-1), 4, 2, 0 at index 2 seen with gap 3 -> true; a later repeat must not overwrite the first index.
  assert.equal(buildTrace(parseInput('{"nums":[4,8,3,7,2,11,6],"k":9}')).result, oracle([4, 8, 3, 7, 2, 11, 6], 9))
  assert.equal(buildTrace(parseInput('{"nums":[23,2,4,6,7],"k":6}')).result, true)
})

test('k = 0 boundary: a zero-sum subarray needs two adjacent zeros in non-negative arrays', () => {
  assert.equal(buildTrace(parseInput('{"nums":[5,0,0,3],"k":0}')).result, true)
  assert.equal(buildTrace(parseInput('{"nums":[5,0,3],"k":0}')).result, false)
})

test('frames name known phases and pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of ['{"nums":[23,2,4,6,7],"k":6}', '{"nums":[1,2,4],"k":13}', '{"nums":[5,0,0,3],"k":0}']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input)))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('input validation enforces official ranges and the labelled visual limit', () => {
  assert.throws(() => parseInput('{"nums":[-1],"k":2}'), /integer from 0/)
  assert.throws(() => parseInput('{"nums":[1,2],"k":-3}'), /k must be/)
  assert.throws(() => parseInput('{"nums":[],"k":2}'), /between 1 and 100000/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(31).fill(1), k: 2 })), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const random = generator(9)
  const cases = []
  for (let trial = 0; trial < 200; trial++) {
    const length = 1 + Math.floor(random() * 9)
    cases.push({ nums: Array.from({ length }, () => Math.floor(random() * 8)), k: Math.floor(random() * 8) })
  }
  cases.push({ nums: [5, 0, 0, 3], k: 0 }, { nums: [14], k: 7 })
  const script = `${python}\nimport json,sys\nprint(json.dumps([check_subarray_sum(c['nums'], c['k']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.nums, c.k), `nums=${c.nums} k=${c.k}`))
})
