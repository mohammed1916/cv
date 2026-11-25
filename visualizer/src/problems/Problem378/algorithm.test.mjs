import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: flatten every cell, sort, and read the k-th entry.
const oracle = (matrix, k) => matrix.flat().sort((a, b) => a - b)[k - 1]

// Deterministic sorted-matrix generator for broader coverage (small values create many duplicates).
function sortedMatrices(seed, count) {
  let state = seed
  const random = () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
  const out = []
  for (let c = 0; c < count; c++) {
    const n = 1 + Math.floor(random() * 4)
    const m = Array.from({ length: n }, () => Array(n).fill(0))
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const floor = Math.max(i > 0 ? m[i - 1][j] : -5, j > 0 ? m[i][j - 1] : -5)
      m[i][j] = floor + Math.floor(random() * 4)
    }
    out.push(m)
  }
  return out
}

const PRESETS = [
  { matrix: [[2, 6, 11, 18], [4, 9, 15, 22], [8, 13, 19, 27], [12, 17, 24, 35]], k: 10 },
  { matrix: [[3, 3], [3, 8]], k: 3 },
  { matrix: [[4, 7], [6, 11]], k: 1 },
  { matrix: [[4, 7], [6, 11]], k: 4 },
]

test('every k of every generated sorted matrix matches the flatten-and-sort oracle', () => {
  for (const matrix of sortedMatrices(378, 60)) {
    const n2 = matrix.length ** 2
    for (let k = 1; k <= n2; k++) {
      const run = buildTrace(parseInput(JSON.stringify({ matrix, k })))
      assert.equal(run.result, oracle(matrix, k), `matrix=${JSON.stringify(matrix)} k=${k}`)
    }
  }
})

test('presets match the oracle', () => {
  for (const preset of PRESETS) {
    assert.equal(buildTrace(parseInput(JSON.stringify(preset))).result, oracle(preset.matrix, preset.k))
  }
})

test('rejects unsorted, non-square and out-of-range inputs', () => {
  assert.throws(() => parseInput('{"matrix":[[3,1],[2,4]],"k":1}'), /row/)
  assert.throws(() => parseInput('{"matrix":[[1,2],[0,4]],"k":1}'), /column/)
  assert.throws(() => parseInput('{"matrix":[[1,2,3],[4,5,6]],"k":1}'), /square/)
  assert.throws(() => parseInput('{"matrix":[[1]],"k":2}'), /k must/)
  assert.throws(() => parseInput('{"matrix":[[1]],"k":1.5}'), /k must/)
})

test('frames use known phases, existing pseudocode lines, and end with the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).heap[0].value, run.result)
  }
})

test('every pseudocode line used by a frame has a Python mapping', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(PRESETS[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on generated matrices', () => {
  const cases = []
  for (const matrix of sortedMatrices(7, 25)) for (let k = 1; k <= matrix.length ** 2; k++) cases.push({ matrix, k })
  const script = `${python}\nimport json,sys\nprint(json.dumps([kthSmallest(c['matrix'], c['k']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.matrix, c.k), JSON.stringify(c)))
})
