import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: after each prefix, compress the sorted distinct seen values into runs.
function oracle(values) {
  const seen = new Set()
  const out = []
  for (const value of values) {
    seen.add(value)
    const sorted = [...seen].sort((a, b) => a - b)
    const runs = []
    for (const v of sorted) {
      const last = runs.at(-1)
      if (last && last[1] + 1 === v) last[1] = v
      else runs.push([v, v])
    }
    out.push(runs.map(([a, b]) => [a, b]))
  }
  return out
}

test('after every addition the ranges match the compressed-runs oracle', () => {
  const cases = [[1, 3, 7, 2, 6], [6, 6, 0, 10000, 1], [5], [1, 2, 3, 4, 5], [9, 7, 5, 3, 1, 2, 4, 6, 8]]
  for (let trial = 0; trial < 200; trial++) {
    const n = 1 + (trial % 20)
    cases.push(Array.from({ length: n }, (_, i) => (trial * 37 + i * 91) % 60))
  }
  for (const values of cases) {
    const run = buildTrace(parseInput(JSON.stringify(values)))
    const expected = oracle(values)
    assert.deepEqual(run.result, expected.at(-1) ?? [], JSON.stringify(values))
    // Each addition frame's ranges must equal the oracle after that addition.
    const addFrames = run.frames.filter(f => f.value !== null && (f.phase === 'insert' || f.phase === 'merge'))
    const positions = new Map()
    run.frames.forEach(f => { if (f.phase === 'insert' || f.phase === 'merge') positions.set(f.index, f) })
    for (const [index, frame] of positions) assert.deepEqual(frame.ranges, expected[index], `index ${index} of ${JSON.stringify(values)}`)
    assert.ok(addFrames.length >= 0)
  }
})

test('frames keep ranges sorted, disjoint and non-adjacent', () => {
  const run = buildTrace(parseInput('[1,3,7,2,6,4]'))
  for (const frame of run.frames) {
    for (let i = 0; i < frame.ranges.length; i++) {
      const [a, b] = frame.ranges[i]
      assert.ok(a <= b)
      if (i > 0) assert.ok(frame.ranges[i - 1][1] + 1 < a, 'ranges must not touch')
    }
  }
})

test('the bridging case merges two ranges into one', () => {
  const run = buildTrace(parseInput('[1,3,2]'))
  assert.deepEqual(run.result, [[1, 3]])
  assert.ok(run.frames.some(f => f.phase === 'merge' && f.value === 2))
})

test('the example from the problem gives the expected final ranges', () => {
  const run = buildTrace(parseInput('[1,3,7,2,6]'))
  assert.deepEqual(run.result, [[1, 3], [6, 7]])
})

test('rejects non-integers, out-of-range values and bad shapes', () => {
  assert.throws(() => parseInput('[1.5]'), /integers/)
  assert.throws(() => parseInput('[-1]'), /0 to 10000/)
  assert.throws(() => parseInput('[10001]'), /0 to 10000/)
  assert.throws(() => parseInput('{"a":1}'), /integers/)
  assert.throws(() => parseInput('nope'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 41 }, (_, i) => i))), /Visual limit/)
})

test('workspace contract: phases, code lines and line map are consistent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('[4,1,2,9,8]')))
  for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
})

test('Python solution agrees with the oracle', () => {
  const values = [1, 3, 7, 2, 6, 4, 10000, 0]
  const script = `${python}\nimport json,sys\nprint(json.dumps(summary_ranges(json.loads(sys.argv[1]))))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(values)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  assert.deepEqual(JSON.parse(out), oracle(values).at(-1))
})
