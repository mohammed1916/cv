import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a result is valid when it uses the same multiset of values and every pair
// satisfies the strict pattern nums[0] < nums[1] > nums[2] < ...
function isValidWiggle(values, original) {
  const sameValues = [...values].sort((a, b) => a - b).join(',') === [...original].sort((a, b) => a - b).join(',')
  if (!sameValues) return false
  for (let i = 0; i + 1 < values.length; i += 1) {
    if (i % 2 === 0 && !(values[i] < values[i + 1])) return false
    if (i % 2 === 1 && !(values[i] > values[i + 1])) return false
  }
  return true
}

// Brute-force existence check for tiny inputs: is any permutation a valid wiggle?
function someValidPermutation(values) {
  const used = Array(values.length).fill(false)
  const current = []
  const walk = () => {
    if (current.length === values.length) return isValidWiggle(current, values)
    for (let i = 0; i < values.length; i += 1) {
      if (used[i]) continue
      used[i] = true
      current.push(values[i])
      const found = walk()
      current.pop()
      used[i] = false
      if (found) return true
    }
    return false
  }
  return walk()
}

const CASES = [
  [2, 2, 3, 3, 4, 5, 6, 7],
  [8, 3],
  [2, 2, 2, 7, 7, 7],
  [1, 8, 3, 9, 5, 10],
  [6],
  [1, 1, 1, 1],
  [4, 5, 5, 6],
  [9, 8, 7, 6, 5, 4, 3, 2, 1],
]

function randomCases(count, seed) {
  let state = seed
  const next = max => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % max
  }
  return Array.from({ length: count }, () => Array.from({ length: 1 + next(7) }, () => next(4)))
}

test('the trace output is a valid wiggle on every case where one exists', () => {
  for (const nums of [...CASES, ...randomCases(300, 13)]) {
    if (!someValidPermutation(nums)) continue
    const run = buildTrace(parseInput(JSON.stringify({ nums })))
    assert.ok(isValidWiggle(run.result, nums), JSON.stringify(nums))
  }
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('[1,2]'), /Use \{/)
  assert.throws(() => parseInput('{"nums":[]}'), /at least one/)
  assert.throws(() => parseInput('{"nums":[1.5]}'), /integers/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ nums }))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[1,2,3]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution produces a valid wiggle wherever one exists', () => {
  const inputs = [...CASES, ...randomCases(60, 17)].filter(nums => someValidPermutation(nums))
  const script = `${python}\nimport json,sys\nprint(json.dumps([wiggle_sort(list(d)) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.ok(isValidWiggle(results[index], nums), JSON.stringify(nums)))
})
