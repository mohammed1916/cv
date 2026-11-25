import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every contiguous subarray directly.
function oracle(nums, k) {
  let best = 0
  for (let start = 0; start < nums.length; start++) {
    let sum = 0
    for (let end = start; end < nums.length; end++) {
      sum += nums[end]
      if (sum === k) best = Math.max(best, end - start + 1)
    }
  }
  return best
}

// Small deterministic pseudo-random generator so the random cases are reproducible.
function random(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const fixed = [
  { nums: [], k: 0 },
  { nums: [0], k: 0 },
  { nums: [5], k: 3 },
  { nums: [1, -1, 5, -2, 3], k: 3 },
  { nums: [-2, -1, 2, 1], k: 1 },
  { nums: [0, 0, 0], k: 0 },
  { nums: [3, -2, 5, -3, 1, 4, -4, 2, 6, -2], k: 6 },
]

test('fixed cases and 300 seeded random cases match the brute-force oracle', () => {
  const next = random(7)
  const cases = [...fixed]
  for (let n = 0; n < 300; n++) {
    const length = Math.floor(next() * 9)
    const nums = Array.from({ length }, () => Math.floor(next() * 11) - 5)
    cases.push({ nums, k: Math.floor(next() * 13) - 6 })
  }
  for (const { nums, k } of cases) {
    const run = buildTrace(parseInput(JSON.stringify({ nums, k })))
    assert.equal(run.result, oracle(nums, k), JSON.stringify({ nums, k }))
  }
})

test('rejects malformed input and the visual limit', () => {
  assert.throws(() => parseInput('{"nums":[1.5],"k":1}'), /integers/)
  assert.throws(() => parseInput('{"nums":[1]}'), /integers/)
  assert.throws(() => parseInput('not json'), /integers/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(41).fill(1), k: 1 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and snapshots are copies', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[], [1, -1, 5, -2, 3], [2, 4, 6]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ nums, k: 3 }))
    assert.equal(run.frames.at(-1).phase, 'done')
    const sizes = run.frames.map(frame => frame.first.length)
    assert.deepEqual(sizes, [...sizes].sort((a, b) => a - b), 'first-seen map only grows')
    assert.ok(run.frames.every(frame => frame.best <= run.result))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [1, 2, 3], k: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and random cases', () => {
  const next = random(11)
  const cases = [...fixed]
  for (let n = 0; n < 60; n++) {
    const length = Math.floor(next() * 9)
    cases.push({ nums: Array.from({ length }, () => Math.floor(next() * 11) - 5), k: Math.floor(next() * 13) - 6 })
  }
  const script = `${python}\nimport json,sys\ncases = json.load(sys.stdin)\nprint(json.dumps([max_sub_array_len(c['nums'], c['k']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script], { input: JSON.stringify(cases), encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.nums, c.k), JSON.stringify(c)))
})
