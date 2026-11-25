import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every triple of positions directly. Equal values never count as an increase.
function oracle(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      for (let k = j + 1; k < nums.length; k++) {
        if (nums[i] < nums[j] && nums[j] < nums[k]) return true
      }
    }
  }
  return false
}

function makeRng(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 2 ** 32
  }
}

test('every array of length 0 to 6 over {0, 1, 2} matches the triple-loop oracle', () => {
  const sequences = [[]]
  for (let length = 1; length <= 6; length++) {
    for (const prefix of sequences.filter(seq => seq.length === length - 1)) {
      for (const value of [0, 1, 2]) sequences.push([...prefix, value])
    }
  }
  for (const nums of sequences.filter(seq => seq.length > 0)) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), `nums=${nums}`)
  }
})

test('random arrays with negative and repeated values match the oracle', () => {
  const rng = makeRng(777)
  for (let trial = 0; trial < 500; trial++) {
    const length = 1 + Math.floor(rng() * 12)
    const nums = Array.from({ length }, () => Math.floor(rng() * 11) - 5)
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('the preset-style arrays give the expected answers', () => {
  assert.equal(buildTrace(parseInput('[2,1,5,0,4,6]')).result, true)
  assert.equal(buildTrace(parseInput('[1,2,3,4,5]')).result, true)
  assert.equal(buildTrace(parseInput('[5,4,3,2,1]')).result, false)
  assert.equal(buildTrace(parseInput('[20,100,10,12,5,13]')).result, true)
  assert.equal(buildTrace(parseInput('[2,2,2,2]')).result, false)
  assert.equal(buildTrace(parseInput('[9,8,7,1,2,3]')).result, true)
})

test('equal values do not form an increase, and the value must be strictly above second', () => {
  assert.equal(buildTrace(parseInput('[6,6,6,6]')).result, false)
  assert.equal(buildTrace(parseInput('[1,1,2,2]')).result, false)
  assert.equal(buildTrace(parseInput('[1,2,2,3]')).result, true)
})

test('accepts the {nums: [...]} wrapper and rejects malformed input', () => {
  assert.equal(buildTrace(parseInput('{"nums":[1,2,3]}')).result, true)
  assert.throws(() => parseInput('{"a":1}'), /JSON array of integers/)
  assert.throws(() => parseInput('[1.5,2,3]'), /32-bit signed range/)
  assert.throws(() => parseInput('[2147483648]'), /32-bit signed range/)
  assert.throws(() => parseInput('[]'), /between 1 and/)
})

test('frames name known phases and existing pseudocode lines, and the final frame matches the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[2, 1, 5, 0, 4, 6], [5, 4, 3, 2, 1], [1, 2, 3, 4, 5]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(nums))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.found, run.result)
    let previousFirst = Infinity
    for (const frame of run.frames) {
      assert.ok(frame.first <= previousFirst, 'first never increases')
      previousFirst = frame.first
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[2,1,5,0,4,6]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const cases = [
    [2, 1, 5, 0, 4, 6],
    [1, 2, 3, 4, 5],
    [5, 4, 3, 2, 1],
    [20, 100, 10, 12, 5, 13],
    [2, 2, 2, 2],
    [6, 6, 6, 6],
    [9, 8, 7, 1, 2, 3],
    [-2147483648, 0, 2147483647],
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([increasing_triplet(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => {
    assert.equal(results[index], oracle(nums), `nums=${nums}`)
  })
})
