import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a linear scan for the smallest value.
const oracle = nums => Math.min(...nums)

// Sorted (non-decreasing) array rotated by `shift` places.
const rotated = (sorted, shift) => [...sorted.slice(shift), ...sorted.slice(0, shift)]

test('hand-checked arrays return the minimum', () => {
  assert.equal(buildTrace(parseInput('[2,2,2,0,2]')).result, 0)
  assert.equal(buildTrace(parseInput('[3,1,3,3,3]')).result, 1)
  assert.equal(buildTrace(parseInput('[1,3,5]')).result, 1)
  assert.equal(buildTrace(parseInput('[1,1,1]')).result, 1)
  assert.equal(buildTrace(parseInput('[10]')).result, 10)
})

test('every rotation of small arrays with repeated values matches the oracle', () => {
  // Enumerate all sorted arrays with values 0..2 up to length 7, then rotate each one.
  for (let n = 1; n <= 7; n++) {
    for (let code = 0; code < 3 ** n; code++) {
      const sorted = []
      let rest = code
      for (let i = 0; i < n; i++) { sorted.push(rest % 3); rest = Math.floor(rest / 3) }
      sorted.sort((a, b) => a - b)
      for (let shift = 0; shift < n; shift++) {
        const nums = rotated(sorted, shift)
        assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
      }
    }
  }
})

test('frames use known phases, mapped lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[1, 3, 5], [2, 2, 2, 0, 2], [3, 1, 3, 3, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.result, oracle(nums))
  }
  assert.ok(buildTrace([2, 2, 2, 0, 2]).frames.some(frame => frame.phase === 'shrink'))
})

test('rejects malformed input and violations of the rotation rule', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[1,3,2,4,0]'), /non-decreasing/)
  assert.throws(() => parseInput('[1,2,5001]'), /-5000 to 5000/)
  assert.throws(() => parseInput('nope'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 41 }, () => 1))), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[1], [1, 3, 5], [2, 2, 2, 0, 2], [3, 1, 3, 3, 3], [1, 1, 1, 1], [0, 1, 2, 2, 2, 2, 2]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_min(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
