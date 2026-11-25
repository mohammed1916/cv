import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle (half-plane test): a polygon is convex when, for every directed edge, all other
// vertices lie on one side of that edge's line. It does not look at consecutive turns at all.
function oracle(points) {
  const n = points.length
  for (let i = 0; i < n; i++) {
    const [ax, ay] = points[i]
    const [bx, by] = points[(i + 1) % n]
    let positive = false
    let negative = false
    for (let k = 0; k < n; k++) {
      if (k === i || k === (i + 1) % n) continue
      const [px, py] = points[k]
      const side = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
      if (side > 0) positive = true
      if (side < 0) negative = true
    }
    if (positive && negative) return false
  }
  return true
}

// Deterministic generator so failures are reproducible.
function makeRandom(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

// Random distinct integer points sorted by angle around their centroid: a simple polygon.
function randomSimplePolygon(random, count) {
  const seen = new Set()
  const points = []
  while (points.length < count) {
    const x = Math.floor(random() * 21)
    const y = Math.floor(random() * 21)
    const key = `${x},${y}`
    if (!seen.has(key)) { seen.add(key); points.push([x, y]) }
  }
  const cx = points.reduce((sum, [x]) => sum + x, 0) / count
  const cy = points.reduce((sum, [, y]) => sum + y, 0) / count
  points.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx))
  return points
}

test('the presets resolve to the expected answers', () => {
  const six = [[0, 2], [2, 0], [5, 0], [7, 3], [5, 6], [1, 5]]
  const concave = [[0, 0], [6, 0], [6, 6], [3, 2], [0, 6]]
  const collinear = [[0, 0], [2, 0], [4, 0], [4, 4], [0, 4]]
  const triangle = [[1, 1], [7, 2], [3, 8]]
  assert.equal(buildTrace(parseInput(JSON.stringify(six))).result, true)
  assert.equal(buildTrace(parseInput(JSON.stringify(concave))).result, false)
  assert.equal(buildTrace(parseInput(JSON.stringify(collinear))).result, true)
  assert.equal(buildTrace(parseInput(JSON.stringify(triangle))).result, true)
  for (const points of [six, concave, collinear, triangle]) {
    assert.equal(buildTrace(points).result, oracle(points))
  }
})

test('random simple polygons agree with the half-plane oracle', () => {
  const random = makeRandom(20260415)
  for (let trial = 0; trial < 1500; trial++) {
    const count = 3 + Math.floor(random() * 6)
    const points = randomSimplePolygon(random, count)
    assert.equal(buildTrace(points).result, oracle(points), `points=${JSON.stringify(points)}`)
  }
})

test('convex by construction stays convex after reversing the boundary order', () => {
  const square = [[0, 0], [4, 0], [4, 4], [0, 4]]
  assert.equal(buildTrace(square.slice().reverse()).result, true)
  const notch = [[0, 0], [4, 0], [2, 1], [4, 4], [0, 4]]
  assert.equal(buildTrace(notch).result, false)
  assert.equal(buildTrace(notch.slice().reverse()).result, false)
})

test('rejects malformed input', () => {
  assert.throws(() => parseInput('[[0,0],[1,1]]'), /at least 3/)
  assert.throws(() => parseInput('[[0,0],[1,1.5],[2,0]]'), /integers/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const points of [[[0, 0], [4, 0], [4, 4], [0, 4]], [[0, 0], [6, 0], [6, 6], [3, 2], [0, 6]]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(points))
    const last = run.frames.at(-1)
    assert.ok(['done', 'mismatch'].includes(last.phase))
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([[0, 0], [6, 0], [6, 6], [3, 2], [0, 6]]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on random simple polygons', () => {
  const random = makeRandom(7)
  const polygons = Array.from({ length: 300 }, () => randomSimplePolygon(random, 3 + Math.floor(random() * 6)))
  const script = `${python}\nimport json,sys\nprint(json.dumps([is_convex(p) for p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(polygons)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  polygons.forEach((points, index) => assert.equal(results[index], oracle(points), `points=${JSON.stringify(points)}`))
})
