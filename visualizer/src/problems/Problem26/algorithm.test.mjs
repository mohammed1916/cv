import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: keep a value when it differs from the value before it in the sorted input.
function oracle(nums) {
  return nums.filter((value, index) => index === 0 || value !== nums[index - 1])
}

const hasPython = (() => {
  try { execFileSync('python3', ['--version'], { stdio: 'ignore' }); return true } catch { return false }
})()

test('every sorted array over values 0..2 up to length seven matches the oracle', () => {
  for (let length = 1; length <= 7; length++) {
    for (let mask = 0; mask < 3 ** length; mask++) {
      const nums = []
      let rest = mask
      for (let i = 0; i < length; i++) { nums.push(rest % 3); rest = Math.floor(rest / 3) }
      nums.sort((a, b) => a - b)
      const run = buildTrace(nums)
      assert.deepEqual(run.result, oracle(nums), `nums=${nums}`)
      assert.equal(run.frames.at(-1).k, oracle(nums).length)
    }
  }
})

test('boundary arrays: empty, single value, all equal, extremes', () => {
  assert.deepEqual(buildTrace([]).result, [])
  assert.deepEqual(buildTrace([6]).result, [6])
  assert.deepEqual(buildTrace([8, 8, 8, 8]).result, [8])
  assert.deepEqual(buildTrace([-100, -100, 100, 100]).result, [-100, 100])
})

test('rejects unsorted input and values outside the official range', () => {
  assert.throws(() => parseInput('[2,1]'), /sorted/)
  assert.throws(() => parseInput('[101]'), /between -100 and 100/)
  assert.throws(() => parseInput('[1,"x"]'), /integers/)
})

test('frames name known phases and existing lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[], [1], [0, 0, 1, 1, 2], [-7, -7, -2, 0, 0, 4]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([0, 0, 1, 2, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle and rewrites the prefix in place', { skip: !hasPython }, () => {
  const cases = [[], [1], [1, 1, 2], [-3, -3, -1, 0, 0, 0, 5], [4, 4, 4, 4]]
  const script = `${python}
import json, sys
out = []
for nums in json.loads(sys.argv[1]):
    k = remove_duplicates(nums)
    out.append([k, nums[:k]])
print(json.dumps(out))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  cases.forEach((nums, index) => {
    assert.equal(out[index][0], oracle(nums).length, `count nums=${nums}`)
    assert.deepEqual(out[index][1], oracle(nums), `prefix nums=${nums}`)
  })
})
