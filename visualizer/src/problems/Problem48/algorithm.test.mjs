import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the clockwise destination formula, out[i][j] = in[n-1-j][i].
// It does not transpose or reverse, so it does not share the solver's method.
function oracle(a) {
  const n = a.length
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => a[n - 1 - j][i]))
}

const copy = a => a.map(row => [...row])

test('representative matrices match the destination-formula oracle', () => {
  const cases = [
    [[1]],
    [[3, 9], [15, 21]],
    [[2, 7, 12], [17, 22, 27], [32, 37, 42]],
    [[3, 8, 13, 18], [23, 28, 33, 38], [43, 48, 53, 58], [63, 68, 73, 78]],
    [[-1000, 1000], [0, 7]],
  ]
  for (const matrix of cases) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(matrix))).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('seeded random square matrices of size 1 to 8 match the oracle', () => {
  let seed = 48
  // Use high bits: the low bits of this generator repeat in short cycles.
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  for (let t = 0; t < 150; t++) {
    const n = 1 + rnd(8)
    const matrix = Array.from({ length: n }, () => Array.from({ length: n }, () => rnd(2001) - 1000))
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(matrix))).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('four quarter turns return the original matrix', () => {
  const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
  let current = copy(matrix)
  for (let turn = 0; turn < 4; turn++) current = buildTrace(parseInput(JSON.stringify(current))).result
  assert.deepEqual(current, matrix)
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[]'), /1 to 20/)
  assert.throws(() => parseInput('[[1,2],[3]]'), /square/)
  assert.throws(() => parseInput('[[1.5]]'), /-1000 to 1000/)
  assert.throws(() => parseInput('[[1001]]'), /-1000 to 1000/)
  assert.throws(() => parseInput('nope'), /JSON array/)
})

test('the grid size limit is reported as a visual limit', () => {
  const big = Array.from({ length: VISUAL_LIMIT + 1 }, () => Array(VISUAL_LIMIT + 1).fill(0))
  assert.throws(() => buildTrace(big), /Visual limit/)
})

test('frames name known phases and pseudocode lines; the last frame equals the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const matrix of [[[5]], [[1, 2], [3, 4]], [[3, 8, 13], [23, 28, 33], [43, 48, 53]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(matrix))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.matrix, run.result)
    // The input is not mutated by the trace.
    assert.deepEqual(run.input, matrix)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[1, 2], [3, 4]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[[1]], [[1, 2], [3, 4]], [[2, 7, 12], [17, 22, 27], [32, 37, 42]], [[-5, 4, 9, 0], [1, 2, 3, 4], [9, 9, -9, 9], [0, 1, 0, 1]]]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([rotate(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(oracle))
})
