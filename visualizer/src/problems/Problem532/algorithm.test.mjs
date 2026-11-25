import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: brute force over index pairs i < j, collecting each unordered value pair once.
function oracle(nums, k) {
  if (k < 0) return 0
  const seen = new Set()
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (Math.abs(nums[i] - nums[j]) === k) seen.add([nums[i], nums[j]].sort((a, b) => a - b).join(','))
    }
  }
  return seen.size
}

const CASES = [
  { nums: [3, 1, 4, 1, 5], k: 2 },
  { nums: [1, 2, 3, 4, 5], k: 1 },
  { nums: [1, 3, 1, 5, 4], k: 0 },
  { nums: [8, 3, 5, 11, 6, 3, 9, 14, 8], k: 3 },
  { nums: [4, 4, 7, 7, 7, 9], k: 0 },
  { nums: [2, 6, 10], k: 3 },
  { nums: [-8, -5, -2, 1, 4], k: 3 },
  { nums: [5], k: 0 },
  { nums: [0, 0, 0, 0], k: 0 },
]

test('every representative case matches the brute-force oracle', () => {
  for (const input of CASES) {
    const run = buildTrace(parseInput(JSON.stringify(input)))
    assert.equal(run.result, oracle(input.nums, input.k), JSON.stringify(input))
  }
})

test('frames name known phases and existing pseudocode lines; the final frame reports the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).found, run.result)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[3,1,4,1,5],"k":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('the solver returns 0 for a negative k even though the parser rejects it', () => {
  assert.equal(buildTrace({ nums: [1, 2], k: -1 }).result, 0)
  assert.equal(oracle([1, 2], -1), 0)
})

test('rejects malformed input and out-of-range values', () => {
  assert.throws(() => parseInput('[1,2]'), /"nums"/)
  assert.throws(() => parseInput('{"nums":[],"k":1}'), /between 1 and 10000/)
  assert.throws(() => parseInput('{"nums":[1],"k":-1}'), /k must be/)
  assert.throws(() => parseInput('{"nums":[1.5],"k":1}'), /integer/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json, sys\nprint(json.dumps([find_pairs(c["nums"], c["k"]) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable here
    throw error
  }
  const answers = JSON.parse(out)
  CASES.forEach((input, index) => assert.equal(answers[index], oracle(input.nums, input.k), JSON.stringify(input)))
})
