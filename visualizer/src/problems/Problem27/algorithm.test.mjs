import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: filter out every occurrence of val, keeping the original order.
function oracle(nums, val) {
  return nums.filter(value => value !== val)
}

const hasPython = (() => {
  try { execFileSync('python3', ['--version'], { stdio: 'ignore' }); return true } catch { return false }
})()

test('every array over values 0..2 up to length six, for each target, matches the oracle', () => {
  for (let length = 0; length <= 6; length++) {
    for (let mask = 0; mask < 3 ** length; mask++) {
      const nums = []
      let rest = mask
      for (let i = 0; i < length; i++) { nums.push(rest % 3); rest = Math.floor(rest / 3) }
      for (const val of [0, 1, 2, 3]) {
        const run = buildTrace({ nums, val })
        assert.deepEqual(run.result, oracle(nums, val), `nums=${nums} val=${val}`)
        assert.equal(run.frames.at(-1).k, oracle(nums, val).length)
      }
    }
  }
})

test('boundary cases: empty array, all removed, nothing removed', () => {
  assert.deepEqual(buildTrace({ nums: [], val: 2 }).result, [])
  assert.deepEqual(buildTrace({ nums: [4, 4, 4], val: 4 }).result, [])
  assert.deepEqual(buildTrace({ nums: [3, 6, 9], val: 5 }).result, [3, 6, 9])
})

test('rejects input outside the official ranges', () => {
  assert.throws(() => parseInput('{"nums":[51],"val":1}'), /between 0 and 50/)
  assert.throws(() => parseInput('{"nums":[1],"val":101}'), /from 0 to 100/)
  assert.throws(() => parseInput('{"nums":[1],"val":1.5}'), /from 0 to 100/)
  assert.throws(() => parseInput('{"nums":"abc","val":1}'), /array of integers/)
})

test('frames name known phases and existing lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ nums: [], val: 0 }, { nums: [3, 2, 2, 3], val: 3 }, { nums: [0, 1, 2], val: 9 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [3, 2, 2, 3], val: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle and rewrites the prefix in place', { skip: !hasPython }, () => {
  const cases = [[[], 1], [[3, 2, 2, 3], 3], [[0, 1, 2, 2, 3, 0, 4, 2], 2], [[4, 4, 4], 4], [[1, 2, 3], 7]]
  const script = `${python}
import json, sys
out = []
for nums, val in json.loads(sys.argv[1]):
    k = remove_element(nums, val)
    out.append([k, nums[:k]])
print(json.dumps(out))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  cases.forEach(([nums, val], index) => {
    assert.equal(out[index][0], oracle(nums, val).length, `count nums=${nums} val=${val}`)
    assert.deepEqual(out[index][1], oracle(nums, val), `prefix nums=${nums} val=${val}`)
  })
})
