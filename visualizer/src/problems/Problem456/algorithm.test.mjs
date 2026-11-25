import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every index triple i < j < k directly against the definition.
function oracle(nums) {
  const n = nums.length
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        if (nums[i] < nums[k] && nums[k] < nums[j]) return true
      }
    }
  }
  return false
}

// Deterministic pseudo-random arrays so failures are reproducible.
function sampleArrays() {
  const arrays = []
  let seed = 7
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  for (let length = 1; length <= 7; length++) {
    for (let round = 0; round < 40; round++) {
      arrays.push(Array.from({ length }, () => (next() % 11) - 5))
    }
  }
  return arrays
}

test('solver agrees with the triple-scan oracle on small arrays', () => {
  for (const nums of sampleArrays()) {
    assert.equal(buildTrace(nums).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('authored presets and the worked example match the oracle', () => {
  const cases = [[3, 1, 4, 2], [1, 2, 3, 4], [8, 3, 11, 5, 9, 2, 7, 4], [5, 5, 5, 5], [-9, -2, -6], [14, 10, 6, 2]]
  for (const nums of cases) assert.equal(buildTrace(nums).result, oracle(nums), `nums=${nums}`)
})

test('parseInput enforces the official value range and the visual limit', () => {
  assert.deepEqual(parseInput('[3, 1, 4, 2]'), [3, 1, 4, 2])
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('1.5, 2'), /not an integer/)
  assert.throws(() => parseInput('1000000001'), /between -10\^9 and 10\^9/)
  assert.throws(() => parseInput(Array.from({ length: 21 }, (_, i) => i).join(',')), /Visual limit/)
})

test('frames use known phases, existing pseudocode lines, and complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[3, 1, 4, 2], [1, 2, 3, 4], [5, 5, 5, 5]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).result, oracle(nums))
    for (const frame of run.frames) assert.notEqual(frame.nums, nums, 'frames must copy the input')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([3, 1, 4, 2, 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', { skip: false }, () => {
  const inputs = [[3, 1, 4, 2], [1, 2, 3, 4], [-9, -2, -6], [5, 5, 5, 5], [14, 10, 6, 2], [8, 3, 11, 5, 9, 2, 7, 4]]
  inputs.push(...sampleArrays().slice(0, 120))
  const script = `${python}\nimport json,sys\nprint(json.dumps([find132pattern(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
