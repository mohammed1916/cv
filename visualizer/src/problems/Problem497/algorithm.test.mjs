import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, pickAt, DRAWS } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: list every lattice point of every rectangle, in rectangle order.
function oracleList(rects) {
  const points = []
  for (const [x1, y1, x2, y2] of rects) {
    for (let x = x1; x <= x2; x++) {
      for (let y = y1; y <= y2; y++) points.push([x, y])
    }
  }
  return points
}

// Valid non-overlapping rectangle sets (strictly x1 < x2 and y1 < y2, no shared lattice points).
const VALID_SETS = [
  [[-6, -3, -3, 1], [1, 2, 5, 4], [8, -2, 9, 3]],
  [[-9, -8, -6, -4]],
  [[0, 0, 2, 1], [4, 0, 6, 3]],
  [[10, 10, 12, 11], [13, 10, 14, 12], [0, -5, 3, -2]],
]

test('the solver maps every offset to exactly the oracle point, so each lattice point is equally likely', () => {
  for (const rects of VALID_SETS) {
    const expected = oracleList(rects)
    const prefix = []
    let total = 0
    for (const [x1, y1, x2, y2] of rects) {
      total += (x2 - x1 + 1) * (y2 - y1 + 1)
      prefix.push(total)
    }
    assert.equal(total, expected.length)
    const allowed = new Set(expected.map(point => point.join(',')))
    const seen = new Set()
    for (let k = 0; k < total; k++) {
      const { point } = pickAt(rects, prefix, k)
      assert.ok(allowed.has(point.join(',')), `k=${k} gives ${point} outside ${JSON.stringify(rects)}`)
      seen.add(point.join(','))
    }
    assert.equal(seen.size, total, 'every lattice point is reached by exactly one k')
  }
})

test('trace draws are reproducible and each returned point lies in its rectangle', () => {
  for (const rects of VALID_SETS.slice(0, 3)) {
    const first = buildTrace({ rects })
    const second = buildTrace({ rects })
    assert.deepEqual(first.result, second.result)
    assert.equal(first.result.length, DRAWS)
    for (const [x, y] of first.result) {
      assert.ok(rects.some(([x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2), `(${x}, ${y}) is inside a rectangle`)
    }
  }
})

test('parser enforces the official rectangle rules and the visual limits', () => {
  assert.deepEqual(parseInput('{"rects":[[0,0,2,1]]}'), { rects: [[0, 0, 2, 1]] })
  assert.throws(() => parseInput('{"rects":[]}'), /between 1 and 100/)
  assert.throws(() => parseInput('{"rects":[[0,0,0,4]]}'), /x1 < x2/)
  assert.throws(() => parseInput('{"rects":[[0,0,3,3],[3,0,5,1]]}'), /must not overlap/)
  assert.throws(() => parseInput('{"rects":[[0,0,2001,1]]}'), /at most 2000/)
  assert.throws(() => buildTrace({ rects: [[0, 0, 30, 30], [40, 0, 70, 30]] }), /400 lattice points/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const rects of VALID_SETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ rects }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.points, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ rects: VALID_SETS[0] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python pick_at agrees with the oracle for every offset of each valid set', () => {
  const script = `${python}\nimport json,sys\nsets = json.loads(sys.argv[1])\nprint(json.dumps([[Solution(r).pick_at(k) for k in range(Solution(r).total)] for r in sets]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(VALID_SETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  VALID_SETS.forEach((rects, index) => {
    const key = point => point.join(',')
    assert.deepEqual(results[index].map(key).sort(), oracleList(rects).map(key).sort(), JSON.stringify(rects))
  })
})
