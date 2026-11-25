import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count occurrences and keep the values that occur exactly once.
function oracle(nums) {
  const counts = new Map()
  for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts].filter(([, count]) => count === 1).map(([value]) => value).sort((a, b) => a - b)
}

// Deterministic generator of valid inputs: pairs of equal values plus two singles.
function makeCase(seed) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state
  }
  const singles = []
  while (singles.length < 2) {
    const value = (next() % 41) - 20
    if (!singles.includes(value)) singles.push(value)
  }
  const pairs = Array.from({ length: next() % 6 }, () => (next() % 41) - 20)
  const values = [...singles, ...pairs.flatMap(value => [value, value])]
  for (let i = values.length - 1; i > 0; i--) {
    const j = next() % (i + 1)
    ;[values[i], values[j]] = [values[j], values[i]]
  }
  return values
}

// A valid case has every value twice except exactly two singles.
function isValidCase(nums) {
  const counts = new Map()
  for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts.values()].every(count => count === 1 || count === 2) && [...counts.values()].filter(count => count === 1).length === 2
}

const PRESETS = [[7, -3, 12, 7, 5, 12, 9, 5], [4, 4, 0, -8], [13, 27], [-6, 2, -6, 9]]

test('preset inputs and generated inputs match the counting oracle', () => {
  for (const nums of PRESETS) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual([...run.result].sort((a, b) => a - b), oracle(nums), JSON.stringify(nums))
  }
  for (let seed = 1; seed <= 200; seed++) {
    const nums = makeCase(seed)
    if (!isValidCase(nums)) continue
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual([...run.result].sort((a, b) => a - b), oracle(nums), `seed=${seed}`)
  }
})

test('rejects inputs that break the official shape', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('{"a":1}'), /must be a JSON array/)
  assert.throws(() => parseInput('[1]'), /2 to 30000/)
  assert.throws(() => parseInput('[1.5, 2]'), /32-bit/)
  assert.throws(() => parseInput('[1, 1]'), /exactly two values/)
  assert.throws(() => parseInput('[1, 2, 3]'), /exactly two values/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.output, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [...PRESETS, [5, 5, -1, 2, 2, 9, 9, 1000000]]
  for (let seed = 1; seed <= 50; seed++) {
    const nums = makeCase(seed)
    if (isValidCase(nums)) cases.push(nums)
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([single_number(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => {
    assert.deepEqual([...results[index]].sort((a, b) => a - b), oracle(nums), JSON.stringify(nums))
  })
})
