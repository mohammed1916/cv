import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count pairs (i, j) with i < j and nums[j] < nums[i], per index. Quadratic on purpose.
function oracle(nums) {
  return nums.map((value, i) => nums.slice(i + 1).filter(other => other < value).length)
}

function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

test('hand-picked arrays match the pairwise oracle', () => {
  const cases = [[5], [2, 2, 2], [1, 2, 3, 4], [4, 3, 2, 1], [5, 2, 6, 1], [-1, -8, 3, -4, 0], [12, 4, 9, 2, 7, 4, 15, 1, 6]]
  for (const nums of cases) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify({ nums }))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('random arrays match the pairwise oracle', () => {
  const random = seeded(315)
  for (let trial = 0; trial < 200; trial += 1) {
    const length = 1 + Math.floor(random() * 25)
    const nums = Array.from({ length }, () => Math.floor(random() * 41) - 20)
    assert.deepEqual(buildTrace({ nums }).result, oracle(nums), JSON.stringify(nums))
  }
})

test('rejects invalid input and official-constraint violations', () => {
  assert.throws(() => parseInput('[1,2]'), /nums/)
  assert.throws(() => parseInput('{"nums": [1.5]}'), /nums/)
  assert.throws(() => parseInput('{"nums": []}'), /between 1 and/)
  assert.throws(() => parseInput('{"nums": [10001]}'), /between -10000 and 10000/)
})

test('frames use known phases, valid pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ nums: [12, 4, 9, 2, 7, 4, 15, 1, 6] }))
  assert.deepEqual(run.frames.at(-1).answer, run.result)
  // Each frame is an independent snapshot: an early frame never shows a later answer value.
  assert.ok(run.frames[0].answer.every(value => value === 0))
})

test('every pseudocode line used by a frame maps to a Python line that exists', () => {
  const pythonLines = python.split('\n').length
  const used = new Set(buildTrace({ nums: [3, 1, 2] }).frames.map(frame => frame.activeLine))
  for (const line of used) {
    assert.ok(pythonLineMap[line], `missing map for line ${line}`)
    assert.ok(pythonLineMap[line] <= pythonLines, `line ${line} maps past the Python source`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[5], [2, 2, 2], [1, 2, 3, 4], [4, 3, 2, 1], [12, 4, 9, 2, 7, 4, 15, 1, 6], [-1, -8, 3, -4, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([count_smaller(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), JSON.stringify(nums)))
})
