import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: an index is a peak when it is strictly greater than both neighbours,
// with the virtual -infinity beyond each end. Any peak is acceptable, so check the property.
function isPeak(nums, index) {
  const left = index === 0 ? -Infinity : nums[index - 1]
  const right = index === nums.length - 1 ? -Infinity : nums[index + 1]
  return nums[index] > left && nums[index] > right
}

// Deterministic pseudo-random arrays (no adjacent equal values) for broad coverage.
function sampleArrays() {
  let seed = 17
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  const arrays = [[1], [4, 7], [7, 4], [1, 2, 3], [3, 2, 1], [1, 2, 1, 3, 5, 6, 4]]
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + (next() % 25)
    const values = []
    for (let i = 0; i < length; i++) {
      let value
      do value = (next() % 41) - 20
      while (i > 0 && value === values[i - 1])
      values.push(value)
    }
    arrays.push(values)
  }
  return arrays
}

test('every sampled array yields an index that is a peak under the boundary convention', () => {
  for (const nums of sampleArrays()) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.ok(isPeak(nums, run.result), `nums=${JSON.stringify(nums)} returned ${run.result}`)
  }
})

test('rejects inputs outside the official shape and constraints', () => {
  assert.throws(() => parseInput('{"nums":[1]}'), /JSON array/)
  assert.throws(() => parseInput('[]'), /between 1 and 1000/)
  assert.throws(() => parseInput('[1,1]'), /must differ/)
  assert.throws(() => parseInput('[2147483648]'), /32-bit/)
  assert.throws(() => parseInput('[1.5]'), /32-bit/)
  assert.throws(() => parseInput('not json'), /JSON array of integers/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[9], [4, 7], [3, 9, 5, 12, 7, 4, 11, 2]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.ok(run.frames.every(frame => frame.result === null || frame === last))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([3, 9, 5, 12, 7, 4, 11, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution returns the same index as the trace on representative inputs', () => {
  const inputs = [[9], [4, 7], [7, 4], [1, 2, 1, 3, 5, 6, 4], [5, 1, -7, 0, 9, -3]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_peak_element(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => {
    assert.equal(results[index], buildTrace(nums).result, `nums=${JSON.stringify(nums)}`)
  })
})
