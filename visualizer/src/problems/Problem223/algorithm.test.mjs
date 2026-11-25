import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count unit cells covered by A or B on a small integer grid.
function oracle(v) {
  const inside = (x1, y1, x2, y2, x, y) => x >= x1 && x + 1 <= x2 && y >= y1 && y + 1 <= y2
  let count = 0
  for (let x = -12; x < 12; x++) for (let y = -12; y < 12; y++) {
    if (inside(v.ax1, v.ay1, v.ax2, v.ay2, x, y) || inside(v.bx1, v.by1, v.bx2, v.by2, x, y)) count++
  }
  return count
}

const toVals = ([ax1, ay1, ax2, ay2, bx1, by1, bx2, by2]) => ({ ax1, ay1, ax2, ay2, bx1, by1, bx2, by2 })
const CASES = [
  [-3, 0, 3, 4, 0, -1, 9, 2],
  [0, 0, 9, 9, 2, 3, 6, 7],
  [0, 0, 4, 5, 4, 0, 8, 5],
  [-5, -5, -2, -1, 2, 3, 7, 8],
  [-10000, -10000, 10000, 10000, -10000, -10000, 10000, 10000],
  [1, 1, 1, 5, 0, 0, 3, 3],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [-4, -2, 5, 6, 1, 3, 9, 8],
]

test('solver result equals the unit-cell union oracle on small rectangles', () => {
  for (const row of CASES.filter(r => r.every(v => Math.abs(v) <= 12))) {
    const vals = toVals(row)
    assert.equal(buildTrace(vals).result, oracle(vals), row.join(' '))
  }
})

test('solver result matches a second direct formula on boundary cases', () => {
  for (const row of CASES) {
    const v = toVals(row)
    const overlapW = Math.max(0, Math.min(v.ax2, v.bx2) - Math.max(v.ax1, v.bx1))
    const overlapH = Math.max(0, Math.min(v.ay2, v.by2) - Math.max(v.ay1, v.by1))
    const expected = (v.ax2 - v.ax1) * (v.ay2 - v.ay1) + (v.bx2 - v.bx1) * (v.by2 - v.by1) - overlapW * overlapH
    assert.equal(buildTrace(v).result, expected, row.join(' '))
  }
})

test('touching edges have zero overlap', () => {
  const run = buildTrace(toVals([0, 0, 4, 5, 4, 0, 8, 5]))
  assert.equal(run.frames.find(f => f.phase === 'overlap').overlap, 0)
  assert.equal(run.result, 20 + 20)
})

test('rejects malformed input and invalid rectangles', () => {
  assert.throws(() => parseInput('1 2 3'), /Enter eight/)
  assert.throws(() => parseInput('0 0 1 1 0 0 1 x'), /integer/)
  assert.throws(() => parseInput('0 0 1 1 0 0 10001 1'), /10\^4/)
  assert.throws(() => parseInput('5 0 1 1 0 0 1 1'), /ax2 >= ax1/)
  assert.throws(() => parseInput('0 0 1 1 0 5 1 1'), /by2 >= by1/)
  assert.equal(parseInput('-3, 0, 3, 4, 0, -1, 9, 2').ax1, -3)
})

test('frames name known phases and existing pseudocode lines, with complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const row of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(toVals(row)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(toVals(CASES[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the formula on every case', () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([compute_area(*c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((row, index) => assert.equal(results[index], buildTrace(toVals(row)).result, row.join(' ')))
})
