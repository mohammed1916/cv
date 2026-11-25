import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const crossOf = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const keysOf = points => points.map(p => `${p[0]},${p[1]}`).sort()

// Independent oracle: a point is on the fence iff some line through it and another point
// has every point on one side (weakly). Interior points never have such a line.
function oracle(points) {
  if (points.length <= 2) return keysOf(points)
  const kept = points.filter((p, i) => points.some((q, j) => {
    if (j === i) return false
    let allNonNeg = true
    let allNonPos = true
    for (const r of points) {
      const c = crossOf(p, q, r)
      if (c < 0) allNonNeg = false
      if (c > 0) allNonPos = false
    }
    return allNonNeg || allNonPos
  }))
  return keysOf(kept)
}

// Deterministic pseudo-random cases (Park-Miller) so failures are reproducible.
function randomCases(count, seedStart) {
  let seed = seedStart
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const cases = []
  for (let c = 0; c < count; c++) {
    const n = 1 + Math.floor(next() * 11)
    const seen = new Set()
    const points = []
    while (points.length < n) {
      const p = [Math.floor(next() * 9) - 4, Math.floor(next() * 9) - 4]
      const key = `${p[0]},${p[1]}`
      if (!seen.has(key)) { seen.add(key); points.push(p) }
    }
    cases.push(points)
  }
  return cases
}

const fixed = [
  [[0, 0], [2, 0], [5, 0], [6, 3], [5, 6], [2, 6], [0, 4], [2, 2], [4, 3], [3, 4]],
  [[1, 2], [3, 4], [5, 6], [7, 8]],
  [[0, 0], [5, 1], [2, 6]],
  [[4, 7]],
  [[0, 0], [1, 0], [2, 0], [0, 1], [0, 2], [1, 1]],
  [[0, 0], [1, 0], [0, 1]],
]
const cases = [...fixed, ...randomCases(300, 20260)]

test('solver returns exactly the oracle boundary set (including collinear points)', () => {
  for (const points of cases) {
    const run = buildTrace(parseInput(JSON.stringify(points)))
    assert.deepEqual(keysOf(run.result), oracle(points), JSON.stringify(points))
    assert.equal(new Set(keysOf(run.result)).size, run.result.length, 'no duplicates')
  }
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const points of fixed) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(points))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(keysOf(run.frames.at(-1).stack), keysOf(run.result))
  }
})

test('every pseudocode line used by a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(fixed[0]))).frames.map(f => f.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects invalid or over-limit input', () => {
  assert.throws(() => parseInput('[[1,2],[1,2]]'), /distinct/)
  assert.throws(() => parseInput('[[1.5,2]]'), /integer pair/)
  assert.throws(() => parseInput('[]'), /non-empty/)
  const many = JSON.stringify(Array.from({ length: 61 }, (_, i) => [i, i * i]))
  assert.throws(() => parseInput(many), /Visual limit/)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([outer_trees(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((points, i) => assert.deepEqual(keysOf(results[i]), oracle(points), JSON.stringify(points)))
})
