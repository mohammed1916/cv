import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: functional recursion that builds each permutation by picking a head.
// It shares no code with the backtracking solver, and it keeps the same index-order output.
function oracle(values) {
  if (values.length === 0) return [[]]
  return values.flatMap((head, i) =>
    oracle(values.filter((_, j) => j !== i)).map(rest => [head, ...rest]))
}

test('every distinct list of length 1 to 5 matches the oracle in order', () => {
  for (const nums of [[1], [1, 2], [3, 1, 2], [-3, 4, 9], [2, 5, 8, 11], [-1, 0, 1, 2], [5, -5, 0, 9, 7]]) {
    assert.deepEqual(buildTrace(nums).result, oracle(nums), JSON.stringify(nums))
  }
})

test('the official length-six boundary matches the oracle', () => {
  const nums = [-10, 10, 0, 3, -7, 6]
  const run = buildTrace(parseInput(JSON.stringify(nums)))
  assert.equal(run.result.length, 720)
  assert.deepEqual(run.result, oracle(nums))
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[]'), /1 to 6/)
  assert.throws(() => parseInput('[1,2,3,4,5,6,7]'), /1 to 6/)
  assert.throws(() => parseInput('[11]'), /-10 to 10/)
  assert.throws(() => parseInput('[1,1]'), /distinct/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and pseudocode lines; the last frame holds every result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[7], [1, 2], [2, 5, 8, 11]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.found, run.result.length)
    const recorded = run.frames.filter(frame => frame.phase === 'record').map(frame => frame.found)
    assert.deepEqual(recorded, recorded.map((_, index) => index + 1))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution returns the same permutations, in the same order, as the oracle', () => {
  const cases = [[1], [1, 2], [1, 2, 3], [3, 1, 2], [-3, 4, 9], [2, 5, 8, 11], [-10, 10, 0, 3, -7, 6]]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([permute(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(oracle))
})
