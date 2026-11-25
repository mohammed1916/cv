import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredPresets from '../../config/examples/local--85.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: test every rectangle of cells (top, bottom, left, right) for all ones.
function oracle(matrix) {
  const m = matrix.length
  const n = matrix[0].length
  let best = 0
  for (let top = 0; top < m; top++) for (let bottom = top; bottom < m; bottom++) {
    for (let left = 0; left < n; left++) for (let right = left; right < n; right++) {
      let allOnes = true
      for (let r = top; r <= bottom && allOnes; r++) for (let c = left; c <= right; c++) {
        if (matrix[r][c] !== '1') { allOnes = false; break }
      }
      if (allOnes) best = Math.max(best, (bottom - top + 1) * (right - left + 1))
    }
  }
  return best
}

// Every m x n matrix of '0'/'1' for m, n in 1..3.
function smallMatrices() {
  const matrices = []
  for (let m = 1; m <= 3; m++) for (let n = 1; n <= 3; n++) {
    for (let bits = 0; bits < 2 ** (m * n); bits++) {
      const matrix = []
      for (let r = 0; r < m; r++) {
        const row = []
        for (let c = 0; c < n; c++) row.push(((bits >> (r * n + c)) & 1) ? '1' : '0')
        matrix.push(row)
      }
      matrices.push(matrix)
    }
  }
  return matrices
}

test('every matrix up to 3 by 3 agrees with the rectangle oracle', () => {
  for (const matrix of smallMatrices()) {
    assert.equal(buildTrace(parseInput(JSON.stringify(matrix))).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('rejects empty, ragged, non-binary and over-limit matrices', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[["1","0"],["1"]]'), /same number/)
  assert.throws(() => parseInput('[["2"]]'), /"0" or "1"/)
  assert.throws(() => parseInput('[[]]'), /at least one cell/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 13 }, () => ['1']))), /Visual limit/)
})

test('numeric 0 and 1 cells are accepted and normalised to strings', () => {
  const parsed = parseInput('[[1,0],[1,1]]')
  assert.deepEqual(parsed, [['1', '0'], ['1', '1']])
  assert.equal(buildTrace(parsed).result, 2)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of authoredPresets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.input))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[["1","0"],["1","1"]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('the authored presets are valid inputs and match the oracle', () => {
  for (const preset of authoredPresets) {
    const parsed = parseInput(JSON.stringify(preset.input))
    assert.equal(buildTrace(parsed).result, oracle(parsed), preset.label)
  }
})

test('Python solution agrees with the oracle on the matrices above', () => {
  const matrices = [...smallMatrices(), ...authoredPresets.map(preset => preset.input)]
  const script = `${python}
import json, sys
print(json.dumps([maximal_rectangle(m) for m in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(matrices)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(output)
  matrices.forEach((matrix, index) => assert.equal(results[index], oracle(matrix), JSON.stringify(matrix)))
})
