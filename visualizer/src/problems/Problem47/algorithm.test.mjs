import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solvePermuteUnique, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: every ordering of the values by picking a head recursively, then
// keep the distinct lists and sort them lexicographically. It shares no code with the solver.
function oracle(values) {
  const all = values.length === 0 ? [[]]
    : values.flatMap((head, i) => oracle(values.filter((_, j) => j !== i)).map(rest => [head, ...rest]))
  const seen = new Map(all.map(p => [JSON.stringify(p), p]))
  return [...seen.values()].sort((a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]
    return 0
  })
}

const solve = nums => buildTrace(parseInput(JSON.stringify(nums))).result

test('official examples', () => {
  assert.deepEqual(solve([1, 1, 2]), [[1, 1, 2], [1, 2, 1], [2, 1, 1]])
  assert.deepEqual(solve([1, 2, 3]), [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]])
})

test('single value and all-equal values', () => {
  assert.deepEqual(solve([7]), [[7]])
  assert.deepEqual(solve([2, 2, 2]), [[2, 2, 2]])
})

test('seeded random arrays of length 1 to 6 match the oracle exactly', () => {
  let seed = 47
  // Use high bits: the low bits of this generator repeat in short cycles.
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 200; t++) {
    const nums = Array.from({ length: 1 + rnd(6) }, () => rnd(7) - 3)
    assert.deepEqual(solve(nums), oracle(nums), JSON.stringify(nums))
  }
})

test('unrestricted solver matches the oracle at the official size of eight', () => {
  for (const nums of [[1, 1, 2, 2, 3, 3, 4, 4], [5, -2, 5, 0, -2, 9, 1, 0]]) {
    assert.deepEqual(solvePermuteUnique(nums), oracle(nums), JSON.stringify(nums))
  }
})

test('the trace shows a visual limit for longer inputs, not a solver error', () => {
  const long = Array.from({ length: VISUAL_LIMIT + 1 }, (_, i) => i)
  assert.throws(() => buildTrace(long), /Visual limit/)
  assert.equal(solvePermuteUnique(long).length, 5040)
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[]'), /1 to 8/)
  assert.throws(() => parseInput('[1,2,3,4,5,6,7,8,9]'), /1 to 8/)
  assert.throws(() => parseInput('[11]'), /-10 to 10/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('frames name known phases and pseudocode lines; the last frame holds every result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[7], [1, 1, 2], [1, 2, 3], [2, 2, 2]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.found, run.result.length)
    const counts = run.frames.map(frame => frame.found)
    assert.deepEqual(counts, [...counts].sort((a, b) => a - b), 'recorded count never goes down')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 1, 2]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution returns the same permutations, in order, as the oracle', () => {
  const cases = [[1, 1, 2], [1, 2, 3], [2, 2], [3, -1, 3, 0], [-10, 10, 0, 0, 1], [7]]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([permute_unique(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(oracle))
})
