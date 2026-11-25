import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: scan 0..n for the first value that is not present.
function oracle(nums) {
  const present = new Set(nums)
  for (let candidate = 0; ; candidate += 1) {
    if (!present.has(candidate)) return candidate
  }
}

// Every permutation of 0..n-1 with one value removed and replaced by n, plus the full range shuffles.
function samples() {
  const out = [[], [0], [1], [1, 0], [0, 1, 3]]
  for (let n = 2; n <= 6; n += 1) {
    for (let missing = 0; missing <= n; missing += 1) {
      const values = Array.from({ length: n + 1 }, (_, value) => value).filter(value => value !== missing)
      out.push([...values].reverse())
      out.push(values)
    }
  }
  return out
}

test('sum-difference answer matches the scan oracle on every sample', () => {
  for (const nums of samples()) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), JSON.stringify(nums))
  }
})

test('parseInput rejects out-of-range, duplicate and non-integer entries', () => {
  assert.throws(() => parseInput('[0,0]'), /distinct/)
  assert.throws(() => parseInput('[5]'), /between 0 and 1/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[]', '[0]', '[3,0,1]', '[9,6,4,2,3,5,7,0,1]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = samples().slice(0, 80)
  const script = `${python}\nimport json,sys\nprint(json.dumps([missing_number(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), JSON.stringify(nums)))
})
