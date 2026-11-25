import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: no pair of meetings may overlap, tested pair by pair without sorting.
// Two half-open meetings overlap exactly when each starts before the other ends.
function oracle(meetings) {
  for (let i = 0; i < meetings.length; i++) {
    for (let j = i + 1; j < meetings.length; j++) {
      const [a0, a1] = meetings[i]
      const [b0, b1] = meetings[j]
      if (a0 < b1 && b0 < a1) return false
    }
  }
  return true
}

function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const PRESETS = [
  [[2, 9], [4, 6], [6, 11], [10, 14], [15, 18], [16, 20]],
  [[1, 3], [5, 7], [9, 11]],
  [[1, 12], [2, 10], [3, 8], [4, 6]],
  [[4, 9]],
  [],
  [[0, 5], [5, 9]],
]

test('solver verdict agrees with the pairwise oracle on presets and random meetings', () => {
  for (const meetings of PRESETS) {
    const run = assertWorkspaceRun(defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap }), buildTrace(meetings))
    assert.equal(run.result, oracle(meetings), JSON.stringify(meetings))
  }
  const random = rng(252)
  for (let trial = 0; trial < 300; trial++) {
    const count = Math.floor(random() * 6)
    const meetings = Array.from({ length: count }, () => {
      const start = Math.floor(random() * 20)
      return [start, start + 1 + Math.floor(random() * 6)]
    })
    assert.equal(buildTrace(meetings).result, oracle(meetings), JSON.stringify(meetings))
  }
})

test('touching meetings are allowed, overlapping meetings are not', () => {
  assert.equal(buildTrace([[0, 5], [5, 9]]).result, true)
  assert.equal(buildTrace([[0, 6], [5, 9]]).result, false)
})

test('rejects malformed pairs and meetings that do not start before they end', () => {
  assert.throws(() => parseInput('{}'), /must be an array/)
  assert.throws(() => parseInput('[[1]]'), /\[start, end\]/)
  assert.throws(() => parseInput('[[5, 5]]'), /start before it ends/)
  assert.throws(() => parseInput('[[-1, 3]]'), /non-negative/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the verdict', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const meetings of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(meetings))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).verdict, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(PRESETS.flatMap(meetings => buildTrace(meetings).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json, sys\nprint(json.dumps([can_attend_meetings([list(m) for m in meetings]) for meetings in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PRESETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  PRESETS.forEach((meetings, index) => assert.equal(results[index], oracle(meetings), JSON.stringify(meetings)))
})
