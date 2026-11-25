import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every ordered sequence explicitly (no table), for small targets.
function enumerateSequences(nums, target) {
  let count = 0
  const walk = remaining => {
    if (remaining === 0) { count++; return }
    for (const num of nums) if (num <= remaining) walk(remaining - num)
  }
  walk(target)
  return count
}

// Second formulation: memoised top-down recurrence, unrelated to the bottom-up table in the solver.
function memoCount(nums, target) {
  const memo = new Map([[0, 1]])
  const f = t => {
    if (t < 0) return 0
    if (memo.has(t)) return memo.get(t)
    const value = nums.reduce((sum, num) => sum + f(t - num), 0)
    memo.set(t, value)
    return value
  }
  return f(target)
}

const CASES = [
  { nums: [2, 3, 5], target: 12 },
  { nums: [4, 6], target: 9 },
  { nums: [3], target: 12 },
  { nums: [1, 2, 3], target: 7 },
  { nums: [5, 2, 8], target: 1 },
  { nums: [1, 2, 3, 4, 5, 6, 7, 8], target: 9 },
]

test('trace result matches the sequence enumeration and the memoised recurrence', () => {
  for (const input of CASES) {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(run.result, enumerateSequences(input.nums, input.target), JSON.stringify(input))
    assert.equal(run.result, memoCount(input.nums, input.target), JSON.stringify(input))
  }
})

test('rejects inputs outside the official constraints and the visual limit', () => {
  assert.throws(() => parseInput('{"nums":[1,1],"target":2}'), /unique/)
  assert.throws(() => parseInput('{"nums":[0],"target":2}'), /1 to 1000/)
  assert.throws(() => parseInput('{"nums":[1],"target":0}'), /target must be/)
  assert.throws(() => parseInput('{"nums":[1],"target":41}'), /Visual limit/)
  assert.throws(() => parseInput('not json'), /JSON/)
})

test('frames use known phases and existing pseudocode lines, and the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.dp[input.target], run.result)
  }
})

test('every pseudocode line used by a frame has a Python mapping', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[2,3],"target":6}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([combinationSum4(c['nums'], c['target']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((input, index) => assert.equal(results[index], enumerateSequences(input.nums, input.target)))
})
