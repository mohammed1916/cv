import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import presets from '../../config/examples/local--363.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every rectangle (top, bottom, left, right) and keep the best sum <= K.
function oracle(matrix, K) {
  let best = null
  const m = matrix.length
  const n = matrix[0].length
  for (let top = 0; top < m; top++) for (let bottom = top; bottom < m; bottom++) {
    for (let left = 0; left < n; left++) for (let right = left; right < n; right++) {
      let sum = 0
      for (let r = top; r <= bottom; r++) for (let c = left; c <= right; c++) sum += matrix[r][c]
      if (sum <= K && (best === null || sum > best)) best = sum
    }
  }
  return best
}

const text = (matrix, K) => JSON.stringify({ matrix, K })

// Deterministic pseudo-random matrices (seeded) so the test is repeatable.
function seeded(seed) {
  let s = seed
  return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff }
}

test('presets match the brute-force rectangle oracle', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const parsed = parseInput(JSON.stringify({ matrix: preset.matrix, K: preset.K }))
    const run = assertWorkspaceRun(algorithm, buildTrace(parsed))
    assert.equal(run.result, oracle(preset.matrix, preset.K), preset.label)
    assert.equal(run.frames.at(-1).best, run.result)
  }
})

test('random small matrices agree with the oracle, including none-allowed cases', () => {
  const rand = seeded(7)
  for (let trial = 0; trial < 150; trial++) {
    const m = 1 + Math.floor(rand() * 4)
    const n = 1 + Math.floor(rand() * 4)
    const matrix = Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(rand() * 21) - 10))
    const K = Math.floor(rand() * 41) - 20
    const run = buildTrace(parseInput(text(matrix, K)))
    assert.equal(run.result, oracle(matrix, K), `matrix=${JSON.stringify(matrix)} K=${K}`)
  }
})

test('the unconstrained maximum can be invalid: the chosen sum must not exceed K', () => {
  const matrix = [[5, -1], [5, -1]]
  assert.equal(buildTrace(parseInput(text(matrix, 4))).result, 4)
  assert.equal(buildTrace(parseInput(text([[9]], 4))).result, null)
})

test('frames name known phases and existing lines, and the best rectangle is consistent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ matrix: preset.matrix, K: preset.K }))))
    for (const frame of run.frames) {
      if (frame.bestRect) {
        const { top, bottom, left, right, sum } = frame.bestRect
        let check = 0
        for (let r = top; r <= bottom; r++) for (let c = left; c <= right; c++) check += preset.matrix[r][c]
        assert.equal(check, sum, preset.label)
        assert.ok(sum <= preset.K)
      }
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(text([[1, 2], [3, 4]], 5))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('[1]'), /JSON object/)
  assert.throws(() => parseInput(text([[1], [1, 2]], 3)), /same length/)
  assert.throws(() => parseInput(text([], 3)), /non-empty/)
  assert.throws(() => parseInput(text([[1]], 'x')), /finite number/)
})

test('Python solution agrees with the oracle on presets and random matrices', () => {
  const rand = seeded(11)
  const cases = presets.map(p => ({ matrix: p.matrix, K: p.K }))
  for (let trial = 0; trial < 60; trial++) {
    const m = 1 + Math.floor(rand() * 4)
    const n = 1 + Math.floor(rand() * 4)
    cases.push({ matrix: Array.from({ length: m }, () => Array.from({ length: n }, () => Math.floor(rand() * 21) - 10)), K: Math.floor(rand() * 41) - 20 })
  }
  const script = `${python}
import json, sys
out = [maxSumSubmatrix(c['matrix'], c['K']) for c in json.loads(sys.argv[1])]
print(json.dumps(out))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(output), cases.map(c => oracle(c.matrix, c.K)))
})
