import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: build each rotation explicitly and compute its weighted sum directly.
function oracle(nums) {
  const n = nums.length
  let best = -Infinity
  for (let k = 0; k < n; k++) {
    const rotated = Array.from({ length: n }, (_, i) => nums[(i - k + n) % n])
    best = Math.max(best, rotated.reduce((sum, value, i) => sum + i * value, 0))
  }
  return best
}

test('seeded random arrays up to 12 numbers match the explicit-rotation oracle', () => {
  let seed = 2024
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + (next() % 12)
    const nums = Array.from({ length }, () => (next() % 201) - 100)
    assert.equal(buildTrace(nums).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('authored presets match the oracle, including all-equal and negative values', () => {
  for (const nums of [[7, -3, 11, 4, -2, 9], [5, 5, 5, 5], [0, 0, 0], [13], [-4, -7, -1, -9]]) {
    assert.equal(buildTrace(nums).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('parseInput enforces value bounds and the visual limit', () => {
  assert.deepEqual(parseInput('4, 3, 2, 6'), [4, 3, 2, 6])
  assert.deepEqual(parseInput('[1,-1]'), [1, -1])
  assert.throws(() => parseInput('101'), /-100 to 100/)
  assert.throws(() => parseInput('1,2,3,4,5,6,7,8,9,10,11,12,13'), /Visual limit/)
  assert.throws(() => parseInput(''), /at least one/)
})

test('frames name known phases and existing pseudocode lines, and the final best matches the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[4, 3, 2, 6], [13], [-4, -7, -1, -9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
    // Snapshots are independent: an earlier frame never shows a later best.
    run.frames.forEach(frame => assert.ok(frame.best === null || frame.best <= run.result))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const lines = new Set(buildTrace([7, -3, 11, 4, -2, 9]).frames.map(frame => frame.activeLine))
  for (const line of lines) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[4, 3, 2, 6], [7, -3, 11, 4, -2, 9], [5, 5, 5, 5], [13], [-4, -7, -1, -9], [0, 0, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_rotate_function(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
