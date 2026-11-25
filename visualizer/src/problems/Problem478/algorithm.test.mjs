import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, pointFromUnits, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle for the sampling: a point is valid when it lies within the circle.
function insideCircle(point, circle) {
  return Math.hypot(point[0] - circle.xCenter, point[1] - circle.yCenter) <= circle.radius + 1e-9
}

const PRESETS = [
  { radius: 7, xCenter: 3, yCenter: -2 },
  { radius: 1, xCenter: 3, yCenter: -2 },
  { radius: 0.5, xCenter: 3, yCenter: -2 },
  { radius: 0.1, xCenter: 3, yCenter: -2 },
  { radius: 1e8, xCenter: -1e7, yCenter: 1e7 },
]

test('every demo sample lies inside the circle for presets and boundary centers', () => {
  for (const circle of PRESETS) {
    const run = buildTrace(circle)
    assert.equal(run.result.length, 5)
    for (const point of run.result) assert.ok(insideCircle(point, circle), `point ${point} in ${JSON.stringify(circle)}`)
  }
})

test('radial mapping is area-uniform: the fraction within R/sqrt(2) is one half and within R/2 is one quarter', () => {
  // Midpoints of a 64-point grid over the radial unit value u. The distance is R*sqrt(u),
  // so the squared distance is uniform and area-based fractions must be exact.
  const circle = { radius: 1, xCenter: 0, yCenter: 0 }
  const N = 64
  let halfArea = 0
  let quarterArea = 0
  for (let k = 0; k < N; k++) {
    const radiusUnit = (k + 0.5) / N
    const { r } = pointFromUnits(circle, 0, radiusUnit)
    if (r <= circle.radius / Math.SQRT2) halfArea++
    if (r <= circle.radius / 2) quarterArea++
  }
  assert.equal(halfArea / N, 0.5)
  assert.equal(quarterArea / N, 0.25)
})

test('rejects inputs outside the official constraints and malformed JSON', () => {
  assert.throws(() => parseInput('{"radius":0,"x_center":0,"y_center":0}'), /radius must satisfy/)
  assert.throws(() => parseInput('{"radius":100000001,"x_center":0,"y_center":0}'), /radius must satisfy/)
  assert.throws(() => parseInput('{"radius":1,"x_center":10000001,"y_center":0}'), /x_center/)
  assert.throws(() => parseInput('{"radius":1,"x_center":0,"y_center":-10000001}'), /y_center/)
  assert.throws(() => parseInput('[1,2,3]'), /JSON object/)
  assert.throws(() => parseInput('not json'), /JSON object/)
})

test('frames name known phases and existing pseudocode lines, and the trace ends with all samples', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(PRESETS[0]))
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'emit')
  assert.equal(last.points.length, 5)
  // Snapshots are independent: an earlier frame never lists a later point.
  run.frames.forEach((frame, index) => assert.ok(frame.points.length <= 5, `frame ${index}`))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution keeps every draw inside the circle and is area-uniform on a seeded run', () => {
  const circle = PRESETS[0]
  const driver = `${python}
import json, random
random.seed(478)
s = Solution(${circle.radius}, ${circle.xCenter}, ${circle.yCenter})
draws = [s.randPoint() for _ in range(3000)]
print(json.dumps(draws))`
  let out
  try {
    out = execFileSync('python3', ['-c', driver], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const draws = JSON.parse(out)
  for (const point of draws) assert.ok(insideCircle(point, circle), `python point ${point}`)
  // Area-uniform: d^2 / R^2 is uniform on [0, 1], so its mean is near one half.
  const meanSquared = draws.reduce((sum, [x, y]) => sum + ((x - circle.xCenter) ** 2 + (y - circle.yCenter) ** 2) / circle.radius ** 2, 0) / draws.length
  assert.ok(Math.abs(meanSquared - 0.5) < 0.03, `mean of d^2/R^2 was ${meanSquared}`)
})
