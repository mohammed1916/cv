import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every integer in [lower, upper] that is absent from nums,
// then merge consecutive integers into ranges. Only used for small spans.
function oracle(nums, lower, upper) {
  const present = new Set(nums)
  const ranges = []
  let start = null
  for (let value = lower; value <= upper + 1; value++) {
    const missing = value <= upper && !present.has(value)
    if (missing && start === null) start = value
    if (!missing && start !== null) {
      ranges.push(start === value - 1 ? String(start) : `${start}->${value - 1}`)
      start = null
    }
  }
  return ranges
}

function sampleCases() {
  let seed = 29
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  const cases = [
    { nums: [-8, -3, -2, 4, 11, 18], lower: -12, upper: 23 },
    { nums: [], lower: 3, upper: 14 },
    { nums: [4, 5, 6, 7], lower: 4, upper: 7 },
    { nums: [0], lower: -100, upper: 100 },
    { nums: [1, 2, 3], lower: 1, upper: 3 },
    { nums: [-100, 100], lower: -100, upper: 100 },
    { nums: [5], lower: 5, upper: 5 },
    { nums: [1, 3], lower: 0, upper: 4 },
  ]
  for (let trial = 0; trial < 300; trial++) {
    const lower = (next() % 41) - 20
    const upper = lower + (next() % 40)
    const values = new Set()
    const count = next() % 12
    for (let i = 0; i < count; i++) values.add((next() % 70) - 25)
    cases.push({ nums: [...values].sort((a, b) => a - b), lower, upper })
  }
  return cases
}

test('matches the enumerate-and-merge oracle on presets and sampled cases', () => {
  for (const { nums, lower, upper } of sampleCases()) {
    const run = buildTrace(parseInput(JSON.stringify({ nums, lower, upper })))
    assert.deepEqual(run.result, oracle(nums, lower, upper), `nums=${JSON.stringify(nums)} lower=${lower} upper=${upper}`)
  }
})

test('rejects malformed input and non-ascending numbers', () => {
  assert.throws(() => parseInput('[1,2]'), /JSON object/)
  assert.throws(() => parseInput('{"nums":[1],"lower":3}'), /integers/)
  assert.throws(() => parseInput('{"nums":[2,2],"lower":0,"upper":5}'), /strictly ascending/)
  assert.throws(() => parseInput('{"nums":[],"lower":6,"upper":5}'), /greater than upper/)
  assert.throws(() => parseInput('{"nums":"1","lower":0,"upper":5}'), /array/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ nums: [-8, -3, -2, 4, 11, 18], lower: -12, upper: 23 }))
  const last = run.frames.at(-1)
  assert.equal(last.phase, 'done')
  assert.deepEqual(last.result, run.result)
  assert.deepEqual(run.result, ['-12->-9', '-7->-4', '-1->3', '5->10', '12->17', '19->23'])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [2, 9], lower: 0, upper: 12 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = sampleCases().slice(0, 12)
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_missing_ranges(c['nums'], c['lower'], c['upper']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.nums, c.lower, c.upper), `case ${index}`))
})
