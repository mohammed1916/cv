import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: from every cell with a 1, walk each of the four directions and count the ones.
function oracle(mat) {
  const m = mat.length
  const n = mat[0].length
  const directions = [[0, 1], [1, 0], [1, 1], [1, -1]]
  let best = 0
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (mat[i][j] !== 1) continue
      for (const [di, dj] of directions) {
        let length = 0
        let r = i
        let c = j
        while (r >= 0 && r < m && c >= 0 && c < n && mat[r][c] === 1) {
          length++
          r += di
          c += dj
        }
        best = Math.max(best, length)
      }
    }
  }
  return best
}

// Deterministic pseudo-random generator so the test set is stable across runs.
function makeRandom(seed) {
  let state = seed
  return n => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % n
  }
}

test('authored walkthrough presets match the independent oracle', () => {
  const presets = [
    [[1, 0, 1, 1, 0], [0, 1, 1, 0, 1], [1, 1, 1, 1, 0], [0, 0, 1, 1, 1]],
    [[0, 0], [0, 0]],
    [[1, 1, 1], [1, 1, 1]],
    [[1, 1, 0, 1, 1, 1]],
  ]
  for (const matrix of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify(matrix))).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('random binary matrices match the independent oracle', () => {
  const rand = makeRandom(562)
  for (let trial = 0; trial < 300; trial++) {
    const m = 1 + rand(6)
    const n = 1 + rand(6)
    const matrix = Array.from({ length: m }, () => Array.from({ length: n }, () => rand(2)))
    assert.equal(buildTrace(parseInput(JSON.stringify(matrix))).result, oracle(matrix), JSON.stringify(matrix))
  }
})

test('rejects ragged, non-binary, and oversized inputs with a clear message', () => {
  assert.throws(() => parseInput('[1,0,1]'), /2D array/)
  assert.throws(() => parseInput('[[1,0],[1]]'), /same length/)
  assert.throws(() => parseInput('[[1,2]]'), /0 or 1/)
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 9 }, () => Array(8).fill(1)))), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the best run', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const matrix of [[[1, 1, 0], [0, 1, 1]], [[0, 0]], [[1]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(matrix))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.equal(run.result, oracle(matrix))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[1,1],[1,0]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random matrices', () => {
  const rand = makeRandom(5)
  const cases = [[[1, 0, 1], [1, 1, 1]], [[0, 0], [0, 0]], [[1, 1, 0, 1, 1, 1]]]
  for (let trial = 0; trial < 80; trial++) {
    const m = 1 + rand(5)
    const n = 1 + rand(5)
    cases.push(Array.from({ length: m }, () => Array.from({ length: n }, () => rand(2))))
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([longest_line(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((matrix, index) => assert.equal(results[index], oracle(matrix), JSON.stringify(matrix)))
})
