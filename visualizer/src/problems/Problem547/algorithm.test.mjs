import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solveProvinces, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: Floyd-Warshall reachability, then count distinct reachability classes.
function oracle(matrix) {
  const n = matrix.length
  const reach = matrix.map((row, i) => row.map((value, j) => value === 1 || i === j))
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (reach[i][k] && reach[k][j]) reach[i][j] = true
      }
    }
  }
  let classes = 0
  for (let i = 0; i < n; i++) {
    if (!reach.some((row, j) => j < i && row[i])) classes++
  }
  return classes
}

// Deterministic symmetric matrices with a 1 on the diagonal.
function randomMatrix(n, seed) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
  const m = Array.from({ length: n }, () => Array(n).fill(0))
  for (let i = 0; i < n; i++) {
    m[i][i] = 1
    for (let j = i + 1; j < n; j++) {
      const bit = next() < 0.3 ? 1 : 0
      m[i][j] = bit
      m[j][i] = bit
    }
  }
  return m
}

const PRESETS = [
  [[1]],
  [[1, 1, 0], [1, 1, 0], [0, 0, 1]],
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
  [[1, 1, 0, 0, 0, 0], [1, 1, 1, 0, 0, 0], [0, 1, 1, 0, 0, 0], [0, 0, 0, 1, 1, 0], [0, 0, 0, 1, 1, 0], [0, 0, 0, 0, 0, 1]],
]

test('solver and trace match the reachability oracle on presets and random graphs', () => {
  for (const matrix of PRESETS) {
    assert.equal(solveProvinces(matrix), oracle(matrix), `preset ${JSON.stringify(matrix)}`)
    assert.equal(buildTrace(matrix).result, oracle(matrix))
  }
  for (let n = 1; n <= 9; n++) {
    for (let seed = 1; seed <= 25; seed++) {
      const matrix = randomMatrix(n, seed * 97 + n)
      assert.equal(solveProvinces(matrix), oracle(matrix), `n=${n} seed=${seed}`)
      assert.equal(buildTrace(matrix).result, oracle(matrix), `trace n=${n} seed=${seed}`)
    }
  }
})

test('parser checks the official shape and symmetry rules', () => {
  assert.deepEqual(parseInput('[[1,0],[0,1]]'), [[1, 0], [0, 1]])
  assert.throws(() => parseInput('[[1,0]]'), /square/)
  assert.throws(() => parseInput('[[0]]'), /must be 1/)
  assert.throws(() => parseInput('[[1,1],[0,1]]'), /symmetric/)
  assert.throws(() => parseInput('[[1,2],[2,1]]'), /0 or 1/)
  assert.throws(() => parseInput('not json'), /as JSON/)
})

test('the trace is bounded by the labelled visual limit', () => {
  assert.throws(() => buildTrace(randomMatrix(VISUAL_LIMIT + 1, 3)), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the count', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const matrix of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(matrix))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.provinces, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...PRESETS, randomMatrix(7, 11), randomMatrix(8, 12)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_circle_num(m) for m in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((matrix, index) => assert.equal(results[index], oracle(matrix), `index ${index}`))
})
