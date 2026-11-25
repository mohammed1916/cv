import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every top-left corner and every side length, checking all cells.
function oracle(matrix) {
  const m = matrix.length
  const n = m ? matrix[0].length : 0
  let best = 0
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    for (let side = 1; r + side <= m && c + side <= n; side++) {
      let ok = true
      for (let a = r; a < r + side && ok; a++) for (let b = c; b < c + side && ok; b++) {
        if (matrix[a][b] !== '1') ok = false
      }
      if (ok) best = Math.max(best, side)
    }
  }
  return best * best
}

const grid = rows => rows.map(row => row.split('').map(String))
const CASES = [
  grid(['101', '111', '111']),
  grid(['0']),
  grid(['1']),
  grid(['00', '00']),
  grid(['11', '11']),
  grid(['10100', '10111', '11111', '10010']),
  grid(['011', '111', '110', '111', '011']),
  grid(['1111', '1111', '1111', '1111']),
  [],
]

test('solver trace result matches the brute-force oracle', () => {
  for (const matrix of CASES) {
    assert.equal(buildTrace(matrix).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('exhaustive 3x3 binary grids match the oracle', () => {
  for (let mask = 0; mask < 512; mask++) {
    const matrix = Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => (mask >> (r * 3 + c)) & 1 ? '1' : '0'))
    assert.equal(buildTrace(matrix).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('rejects malformed matrices', () => {
  assert.throws(() => parseInput('not json'), /JSON/)
  assert.throws(() => parseInput('[["1"],["1","0"]]'), /same length/)
  assert.throws(() => parseInput('[[1,0]]'), /"0" or "1"/)
  assert.equal(parseInput('[]').length, 0)
})

test('frames name known phases and existing pseudocode lines, with complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const matrix of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(matrix))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    const snapshots = run.frames.map(frame => frame.dp).filter(Boolean)
    snapshots.forEach((table, index) => {
      if (index > 0) assert.notEqual(table, snapshots[index - 1], 'each snapshot is a fresh copy')
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(grid(['101', '111'])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([maximal_square(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((matrix, index) => assert.equal(results[index], oracle(matrix), JSON.stringify(matrix)))
})
