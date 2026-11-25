import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: search for the fewest added values in [1, n] (as a multiset) that make every target reachable
// as a subset sum. Brute force, so only used for small n.
function coverable(values, n) {
  const reach = new Set([0])
  for (const value of values) {
    for (const sum of [...reach]) reach.add(sum + value)
  }
  for (let target = 1; target <= n; target++) if (!reach.has(target)) return false
  return true
}

function oracle(nums, n) {
  for (let k = 0; ; k++) {
    const search = (start, left, chosen) => {
      if (left === 0) return coverable([...nums, ...chosen], n)
      for (let value = start; value <= n; value++) {
        if (search(value, left - 1, [...chosen, value])) return true
      }
      return false
    }
    if (search(1, k, [])) return k
  }
}

// Exhaustive check: every set of distinct values drawn from 1..n, for n <= 9.
test('every sorted subset of 1..n up to n = 9 matches the brute-force oracle', () => {
  for (let n = 1; n <= 9; n++) {
    for (let mask = 0; mask < 1 << n; mask++) {
      const nums = []
      for (let value = 1; value <= n; value++) if (mask & (1 << (value - 1))) nums.push(value)
      if (nums.length === 0) continue
      const run = buildTrace(parseInput(JSON.stringify({ nums, n })))
      assert.equal(run.result, oracle(nums, n), `nums=${nums} n=${n}`)
    }
  }
})

test('boundary inputs with large n and duplicate values', () => {
  assert.equal(buildTrace(parseInput(JSON.stringify({ nums: [1], n: 1 }))).result, 0)
  assert.equal(buildTrace(parseInput(JSON.stringify({ nums: [2], n: 1 }))).result, 1)
  assert.equal(buildTrace(parseInput(JSON.stringify({ nums: [1, 1, 1], n: 2147483647 }))).result, 29)
})

test('rejects inputs outside the official shape and constraints', () => {
  assert.throws(() => parseInput('[1, 3]'), /Use \{/)
  assert.throws(() => parseInput(JSON.stringify({ nums: [3, 1], n: 6 })), /sorted/)
  assert.throws(() => parseInput(JSON.stringify({ nums: [0], n: 6 })), /from 1 to 10000/)
  assert.throws(() => parseInput(JSON.stringify({ nums: [1], n: 0 })), /n must/)
  assert.throws(() => parseInput(JSON.stringify({ nums: [], n: 6 })), /between 1 and 1000/)
})

test('frames name known phases and existing pseudocode lines, and each patch count is the final result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of [
    JSON.stringify({ nums: [1, 4, 13, 25], n: 90 }),
    JSON.stringify({ nums: [1, 2, 4, 8], n: 15 }),
    JSON.stringify({ nums: [3, 7], n: 24 }),
    JSON.stringify({ nums: [1], n: 17 }),
  ]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).patches, run.result)
    let previousMiss = 0
    for (const frame of run.frames) {
      assert.ok(frame.miss >= previousMiss, 'coverage never shrinks')
      previousMiss = frame.miss
      assert.equal(frame.patchValues.length, frame.patches)
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify({ nums: [1, 4], n: 40 }))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [
    { nums: [1, 4, 13, 25], n: 90 },
    { nums: [1, 2, 4, 8], n: 15 },
    { nums: [3, 7], n: 24 },
    { nums: [1], n: 17 },
    { nums: [1, 1, 1], n: 2147483647 },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_patches(c['nums'], c['n']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => {
    assert.equal(results[index], buildTrace(parseInput(JSON.stringify(c))).result, `case ${index}`)
  })
})
