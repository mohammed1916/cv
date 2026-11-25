import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the smallest value is found by a linear scan.
const oracle = nums => Math.min(...nums)

// Build a sorted array of distinct values, then rotate it by `shift` places.
function rotated(sorted, shift) {
  return [...sorted.slice(shift), ...sorted.slice(0, shift)]
}

test('hand-checked arrays return the minimum', () => {
  assert.equal(buildTrace(parseInput('[3,4,5,1,2]')).result, 1)
  assert.equal(buildTrace(parseInput('[4,5,6,7,0,1,2]')).result, 0)
  assert.equal(buildTrace(parseInput('[11,13,15,17]')).result, 11)
  assert.equal(buildTrace(parseInput('[7]')).result, 7)
  assert.equal(buildTrace(parseInput('[5,1]')).result, 1)
})

test('every rotation of distinct arrays up to 13 values matches the oracle', () => {
  for (let n = 1; n <= 13; n++) {
    const sorted = Array.from({ length: n }, (_, i) => i * 3 - 17)
    for (let shift = 0; shift < n; shift++) {
      const nums = rotated(sorted, shift)
      assert.equal(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
    }
  }
})

test('frames use known phases, mapped lines and the window only shrinks', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace([19, 25, 30, 2, 7, 9]))
  let previousWidth = Infinity
  for (const frame of run.frames) {
    if (frame.phase === 'go_right' || frame.phase === 'go_left') {
      const width = frame.hi - frame.lo
      assert.ok(width < previousWidth || previousWidth === Infinity)
      previousWidth = width
    }
  }
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).result, 2)
})

test('rejects malformed input and violations of the rotation rule', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[1,2,2]'), /unique/)
  assert.throws(() => parseInput('[1,3,2]'), /sorted in increasing order/)
  assert.throws(() => parseInput('[1,2,3,4,5,5001]'), /-5000 to 5000/)
  assert.throws(() => parseInput('nope'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 41 }, (_, i) => i))), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[1], [5, 1], [3, 4, 5, 1, 2], [4, 5, 6, 7, 0, 1, 2], [11, 13, 15, 17], [2, 3, 4, 5, 6, 7, -9]]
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
