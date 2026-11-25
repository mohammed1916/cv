import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: with no obstacles, the shortest 4-direction path between two cells equals
// their Manhattan distance, so each cell's answer is the minimum Manhattan distance to any 0.
function oracle(mat) {
  const zeros = []
  mat.forEach((row, r) => row.forEach((value, c) => { if (value === 0) zeros.push([r, c]) }))
  return mat.map((row, r) => row.map((_, c) => Math.min(...zeros.map(([zr, zc]) => Math.abs(zr - r) + Math.abs(zc - c)))))
}

// Deterministic pseudo-random matrices so failures are reproducible.
function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomMatrix(random, rows, cols) {
  const mat = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (random() < 0.3 ? 0 : 1)))
  const r = Math.floor(random() * rows)
  const c = Math.floor(random() * cols)
  mat[r][c] = 0
  return mat
}

const PRESETS = [
  [[1, 1, 1, 0, 1], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0]],
  [[0, 1, 1, 1], [1, 1, 1, 1], [1, 1, 1, 1]],
  [[0, 0, 0], [0, 0, 0]],
  [[1, 1, 0, 1, 1, 1]],
  [[0]],
]

test('the presets match the Manhattan oracle and the trace result', () => {
  for (const mat of PRESETS) {
    const run = buildTrace(parseInput(JSON.stringify(mat)))
    assert.deepEqual(run.result, oracle(mat))
  }
})

test('seeded random matrices up to 8 by 8 match the oracle', () => {
  const random = seeded(542)
  for (let trial = 0; trial < 200; trial++) {
    const rows = 1 + Math.floor(random() * 8)
    const cols = 1 + Math.floor(random() * 8)
    const mat = randomMatrix(random, rows, cols)
    const run = buildTrace(parseInput(JSON.stringify(mat)))
    assert.deepEqual(run.result, oracle(mat), `trial ${trial} ${JSON.stringify(mat)}`)
  }
})

test('rejects malformed input, official violations and the visual limit', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[[0,1],[1]]'), /same non-zero length/)
  assert.throws(() => parseInput('[[0,2]]'), /0 or 1/)
  assert.throws(() => parseInput('[[1,1],[1,1]]'), /at least one 0/)
  assert.throws(() => parseInput(JSON.stringify([Array(9).fill(0)])), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the last frame holds the final distances', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const mat of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(mat))))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.dist, run.result)
    // Snapshots are independent: an early frame's grid never carries a later distance.
    assert.ok(run.frames[0].dist.flat().every(value => value === Infinity || value === 0))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[[1,0,1],[1,1,1]]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random matrices', () => {
  const random = seeded(7)
  const cases = [...PRESETS]
  for (let i = 0; i < 20; i++) cases.push(randomMatrix(random, 1 + Math.floor(random() * 6), 1 + Math.floor(random() * 6)))
  const script = `${python}\nimport json,sys\nprint(json.dumps([update_matrix(m) for m in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((mat, index) => assert.deepEqual(results[index], oracle(mat), `case ${index}`))
})
