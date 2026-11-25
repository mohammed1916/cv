import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: concatenate the rows in order.
const oracle = vector => vector.flat()

function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const PRESETS = [
  [[3, 7, 11], [], [15], [19, 23, 27, 31], [], [35, 39]],
  [[], [], []],
  [[4, 8, 12, 16]],
  [[17]],
  [],
  [[], [5], []],
]

test('solver output agrees with the flatten oracle on presets and random vectors', () => {
  for (const vector of PRESETS) {
    const run = assertWorkspaceRun(defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap }), buildTrace(vector))
    assert.deepEqual(run.result, oracle(vector), JSON.stringify(vector))
  }
  const random = rng(251)
  for (let trial = 0; trial < 200; trial++) {
    const rows = Array.from({ length: Math.floor(random() * 5) }, () =>
      Array.from({ length: Math.floor(random() * 4) }, () => Math.floor(random() * 100) - 50))
    assert.deepEqual(buildTrace(rows).result, oracle(rows), JSON.stringify(rows))
  }
})

test('repeated hasNext calls never consume a value', () => {
  const run = buildTrace([[1, 2]])
  const checks = run.frames.filter(frame => frame.phase === 'check')
  // Two hasNext calls before each of two next calls, then one final false.
  assert.deepEqual(checks.map(frame => frame.lastCall), ['hasNext() → true', 'hasNext() → true', 'hasNext() → true', 'hasNext() → true', 'hasNext() → false'])
  assert.deepEqual(run.result, [1, 2])
})

test('rejects non-array input and rows that are not arrays of numbers', () => {
  assert.throws(() => parseInput('{}'), /must be an array/)
  assert.throws(() => parseInput('[1, 2]'), /Row 0 must be an array/)
  assert.throws(() => parseInput('[["a"]]'), /Row 0 must be an array/)
})

test('frames name known phases and existing pseudocode lines, and snapshots are independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const vector of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(vector))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).output, run.result)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.output.length <= run.result.length, `frame ${index}`)
    })
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json, sys\nresults = []\nfor vector in json.loads(sys.argv[1]):\n    it = Vector2D(vector)\n    out = []\n    while it.hasNext():\n        out.append(it.next())\n    results.append(out)\nprint(json.dumps(results))\n`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PRESETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  PRESETS.forEach((vector, index) => assert.deepEqual(results[index], oracle(vector), JSON.stringify(vector)))
})
