import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import presets from '../../config/examples/local--365.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over every jug state (x, y) reachable by fill,
// empty and pour moves. The target is measurable if some state holds z in a jug or in total.
function oracle(a, b, z) {
  const key = (x, y) => `${x},${y}`
  const seen = new Set([key(0, 0)])
  const queue = [[0, 0]]
  while (queue.length) {
    const [x, y] = queue.shift()
    if (x === z || y === z || x + y === z) return true
    const pour1 = Math.min(x, b - y)
    const pour2 = Math.min(y, a - x)
    const next = [[a, y], [x, b], [0, y], [x, 0], [x - pour1, y + pour1], [x + pour2, y - pour2]]
    for (const [nx, ny] of next) {
      if (!seen.has(key(nx, ny))) { seen.add(key(nx, ny)); queue.push([nx, ny]) }
    }
  }
  return false
}

const text = (a, b, z) => JSON.stringify({ a, b, z })

test('presets match the state-search oracle', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text(preset.a, preset.b, preset.z))))
    assert.equal(run.result, oracle(preset.a, preset.b, preset.z), preset.label)
    assert.equal(run.frames.at(-1).verdict, run.result)
  }
})

test('all small capacity pairs and targets agree with the state-search oracle', () => {
  for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) for (let z = 0; z <= a + b + 2; z++) {
    assert.equal(buildTrace(parseInput(text(a, b, z))).result, oracle(a, b, z), `a=${a} b=${b} z=${z}`)
  }
})

test('edge cases: zero capacities and the target above total capacity', () => {
  assert.equal(buildTrace(parseInput(text(0, 0, 0))).result, true)
  assert.equal(buildTrace(parseInput(text(0, 0, 3))).result, false)
  assert.equal(buildTrace(parseInput(text(4, 7, 12))).result, false)
  assert.equal(buildTrace(parseInput(text(0, 9, 9))).result, true)
})

test('Euclid frames show the remainder sequence and the gcd', () => {
  const run = buildTrace(parseInput(text(9, 14, 11)))
  const gcdFrame = run.frames.find(frame => frame.phase === 'gcd')
  assert.equal(gcdFrame.gcd, 1)
  assert.ok(gcdFrame.euclid.length >= 1)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) assertWorkspaceRun(algorithm, buildTrace(parseInput(text(preset.a, preset.b, preset.z))))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(text(9, 14, 11))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('rejects negative or non-integer values', () => {
  assert.throws(() => parseInput(text(-1, 2, 3)), /non-negative integer/)
  assert.throws(() => parseInput(text(1.5, 2, 3)), /non-negative integer/)
  assert.throws(() => parseInput('[1,2,3]'), /JSON object/)
})

test('Python solution agrees with the oracle on the small grid', () => {
  const cases = []
  for (let a = 0; a <= 8; a++) for (let b = 0; b <= 8; b++) for (let z = 0; z <= a + b + 1; z++) cases.push([a, b, z])
  const script = `${python}
import json, sys
print(json.dumps([canMeasureWater(a, b, z) for a, b, z in json.loads(sys.argv[1])]))`
  let output
  try {
    output = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(output), cases.map(([a, b, z]) => oracle(a, b, z)))
})
