import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: scan every cell, with no use of the sorted order.
function oracle(matrix, target) {
  return matrix.some(row => row.includes(target))
}

// Deterministic sorted matrices from a small linear congruential generator.
function sortedMatrix(seed, rows, cols) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state % 7 }
  const grid = []
  for (let r = 0; r < rows; r++) {
    const row = []
    for (let c = 0; c < cols; c++) {
      const up = r > 0 ? grid[r - 1][c] : -Infinity
      const left = c > 0 ? row[c - 1] : -Infinity
      row.push(Math.max(up, left, 0) + next())
    }
    grid.push(row)
  }
  return grid
}

const presets = [
  { matrix: [[2, 7, 12, 18], [5, 9, 15, 23], [8, 14, 21, 28], [11, 19, 26, 35]], target: 21 },
  { matrix: [[2, 7, 12], [5, 9, 15], [8, 14, 21]], target: 13 },
  { matrix: [[3, 8], [6, 12]], target: 3 },
  { matrix: [[3, 8], [6, 12]], target: 12 },
  { matrix: [[17]], target: 19 },
]

test('search result matches the cell-scan oracle on presets and generated sorted grids', () => {
  for (const input of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input.matrix, input.target))
  }
  for (let seed = 1; seed <= 60; seed++) {
    const matrix = sortedMatrix(seed, 1 + (seed % 5), 1 + (seed % 6))
    const values = matrix.flat()
    for (const target of [...values, values[0] - 1, values.at(-1) + 1, values[1] ?? 0]) {
      const run = buildTrace(parseInput(JSON.stringify({ matrix, target })))
      assert.equal(run.result, oracle(matrix, target), `seed=${seed} target=${target}`)
    }
  }
})

test('frames use known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(input))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.found, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(presets[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects unsorted rows or columns, ragged rows and the visual size limit', () => {
  assert.throws(() => parseInput('{"matrix":[[1,3,2]],"target":1}'), /sorted/)
  assert.throws(() => parseInput('{"matrix":[[1,2],[0,3]],"target":1}'), /column/)
  assert.throws(() => parseInput('{"matrix":[[1,2],[3]],"target":1}'), /same length/)
  assert.throws(() => parseInput(JSON.stringify({ matrix: [Array.from({ length: 11 }, (_, i) => i)], target: 1 })), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...presets, ...Array.from({ length: 30 }, (_, i) => ({ matrix: sortedMatrix(i + 5, 3, 4), target: i }))]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([search_matrix(c['matrix'], c['target']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((input, index) => assert.equal(results[index], oracle(input.matrix, input.target), JSON.stringify(input)))
})
