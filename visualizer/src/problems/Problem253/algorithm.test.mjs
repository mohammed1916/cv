import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the peak number of meetings running at once. Concurrency can only peak at
// a meeting's start time, and a meeting covers a moment t when start <= t < end.
function oracle(meetings) {
  let peak = 0
  for (const [probe] of meetings) {
    const running = meetings.filter(([start, end]) => start <= probe && probe < end).length
    peak = Math.max(peak, running)
  }
  return peak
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
  [[7, 10], [2, 4]],
]

test('solver room count agrees with the peak-overlap oracle on presets and random meetings', () => {
  for (const meetings of PRESETS) {
    const run = assertWorkspaceRun(defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap }), buildTrace(meetings))
    assert.equal(run.result, oracle(meetings), JSON.stringify(meetings))
  }
  const random = rng(253)
  for (let trial = 0; trial < 300; trial++) {
    const count = Math.floor(random() * 8)
    const meetings = Array.from({ length: count }, () => {
      const start = Math.floor(random() * 15)
      return [start, start + 1 + Math.floor(random() * 6)]
    })
    assert.equal(buildTrace(meetings).result, oracle(meetings), JSON.stringify(meetings))
  }
})

test('a room is reused when a meeting ends exactly as the next begins', () => {
  assert.equal(buildTrace([[0, 5], [5, 9]]).result, 1)
  assert.equal(buildTrace([[0, 6], [5, 9]]).result, 2)
})

test('rejects malformed pairs and meetings that do not start before they end', () => {
  assert.throws(() => parseInput('{}'), /must be an array/)
  assert.throws(() => parseInput('[[1,2,3]]'), /\[start, end\]/)
  assert.throws(() => parseInput('[[4, 4]]'), /start before it ends/)
})

test('frames name known phases and existing pseudocode lines, and the room snapshot matches the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const meetings of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(meetings))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).rooms.length, run.result)
    run.frames.forEach((frame, index) => {
      const ids = frame.rooms.map(room => room.id)
      assert.equal(new Set(ids).size, ids.length, `frame ${index} repeats a room id`)
    })
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(PRESETS.flatMap(meetings => buildTrace(meetings).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json, sys\nprint(json.dumps([min_meeting_rooms([list(m) for m in meetings]) for meetings in json.loads(sys.argv[1])]))`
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
