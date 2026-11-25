import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sample the height at every coordinate that appears as an edge.
function oracle(buildings) {
  const xs = [...new Set(buildings.flatMap(([left, right]) => [left, right]))].sort((a, b) => a - b)
  const points = []
  let previous = 0
  for (const x of xs) {
    let height = 0
    for (const [left, right, h] of buildings) if (left <= x && x < right) height = Math.max(height, h)
    if (height !== previous) {
      points.push([x, height])
      previous = height
    }
  }
  return points
}

const CASES = [
  [[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]],
  [[0, 2, 3], [2, 5, 3]],
  [[1, 6, 5], [3, 9, 9], [5, 7, 12], [9, 13, 6], [11, 16, 8], [19, 23, 4]],
  [[2, 5, 7], [5, 9, 7], [9, 12, 7]],
  [[4, 11, 8]],
  [[2, 8, 5], [2, 6, 11], [2, 10, 7]],
  [[0, 5, 2], [1, 3, 2], [4, 9, 2]],
  [[0, 3, 1], [3, 6, 1], [6, 9, 1], [9, 12, 1]],
]

// Deterministic random buildings sorted by left edge so failures reproduce.
function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}
const random = seeded(77)
for (let c = 0; c < 150; c++) {
  const count = 1 + Math.floor(random() * 8)
  const buildings = Array.from({ length: count }, () => {
    const left = Math.floor(random() * 20)
    return [left, left + 1 + Math.floor(random() * 10), 1 + Math.floor(random() * 12)]
  }).sort((a, b) => a[0] - b[0])
  CASES.push(buildings)
}

test('key points match the coordinate-sampling oracle on fixed and random cases', () => {
  for (const buildings of CASES) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(buildings))).result, oracle(buildings), JSON.stringify(buildings))
  }
})

test('buildings that share an endpoint do not create a spurious key point', () => {
  // A roof ends at x=5 exactly where another of the same height starts.
  assert.deepEqual(buildTrace([[0, 5, 2], [5, 9, 2]]).result, [[0, 2], [9, 0]])
  assert.deepEqual(buildTrace([[0, 3, 1], [3, 6, 1], [6, 9, 1], [9, 12, 1]]).result, [[0, 1], [12, 0]])
})

test('parseInput enforces the official constraints and reports the visual limit separately', () => {
  assert.throws(() => parseInput('[]'), /between 1 and/)
  assert.throws(() => parseInput('[[3,3,4]]'), /left < right/)
  assert.throws(() => parseInput('[[1,4,0]]'), /height/)
  assert.throws(() => parseInput('[[1,4]]'), /triple/)
  assert.throws(() => parseInput('[[5,9,2],[1,4,3]]'), /sorted/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 13 }, (_, i) => [i, i + 1, 1]))), /Visual limit/)
  assert.deepEqual(parseInput('[[1,4,5],[2,6,3]]'), [[1, 4, 5], [2, 6, 3]])
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const buildings of CASES.slice(0, 10)) {
    const run = assertWorkspaceRun(algorithm, buildTrace(buildings))
    assert.deepEqual(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(CASES[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([get_skyline(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), CASES.map(oracle))
})
