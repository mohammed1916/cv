import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every pair of prefix sums S[a] < S[b] (a < b) and test the range.
function oracle(nums, lower, upper) {
  const prefix = [0]
  for (const value of nums) prefix.push(prefix.at(-1) + value)
  let count = 0
  for (let a = 0; a < prefix.length; a++) {
    for (let b = a + 1; b < prefix.length; b++) {
      const sum = prefix[b] - prefix[a]
      if (sum >= lower && sum <= upper) count++
    }
  }
  return count
}

function random(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const fixed = [
  { nums: [-2, 5, -1], lower: -2, upper: 2 },
  { nums: [0, 0, 0], lower: 0, upper: 0 },
  { nums: [2, 5, 8], lower: 20, upper: 25 },
  { nums: [-3, -4, 2, -6], lower: -9, upper: -4 },
  { nums: [4, -6, 3, 8, -5, 2, -1, 7], lower: -2, upper: 5 },
  { nums: [1], lower: 1, upper: 1 },
]

test('fixed and seeded random cases match the all-pairs oracle', () => {
  const next = random(5)
  const cases = [...fixed]
  for (let n = 0; n < 250; n++) {
    const length = 1 + Math.floor(next() * 12)
    const nums = Array.from({ length }, () => Math.floor(next() * 13) - 6)
    const lower = Math.floor(next() * 21) - 12
    const upper = lower + Math.floor(next() * 15)
    cases.push({ nums, lower, upper })
  }
  for (const c of cases) {
    const run = buildTrace(c)
    assert.equal(run.result, oracle(c.nums, c.lower, c.upper), JSON.stringify(c))
  }
})

test('parseInput enforces the verified official bounds and the visual limit', () => {
  assert.throws(() => parseInput('{"nums":[],"lower":0,"upper":0}'), /at least one/)
  assert.throws(() => parseInput('{"nums":[1],"lower":3,"upper":2}'), /lower <= upper|lower/)
  assert.throws(() => parseInput('{"nums":[1],"lower":-100001,"upper":0}'), /10\^5/)
  assert.throws(() => parseInput('{"nums":[2147483648],"lower":0,"upper":0}'), /-2\^31/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(17).fill(1), lower: 0, upper: 1 })), /Visual limit/)
  assert.deepEqual(parseInput('{"nums":[1,2],"lower":0,"upper":3}'), { nums: [1, 2], lower: 0, upper: 3 })
})

test('frames name known phases and existing pseudocode lines; each snapshot is a copy', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const c of [fixed[0], fixed[4], { nums: [1, 2, 3, 4, 5], lower: 2, upper: 6 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(c))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).count, run.result)
    const counts = run.frames.map(frame => frame.count)
    assert.deepEqual(counts, [...counts].sort((a, b) => a - b), 'running count never decreases')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(fixed[4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and random cases', () => {
  const next = random(9)
  const cases = [...fixed]
  for (let n = 0; n < 150; n++) {
    const length = 1 + Math.floor(next() * 12)
    const nums = Array.from({ length }, () => Math.floor(next() * 13) - 6)
    const lower = Math.floor(next() * 21) - 12
    cases.push({ nums, lower, upper: lower + Math.floor(next() * 15) })
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([count_range_sum(c['nums'], c['lower'], c['upper']) for c in json.load(sys.stdin)]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { input: JSON.stringify(cases), encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.nums, c.lower, c.upper), JSON.stringify(c)))
})
