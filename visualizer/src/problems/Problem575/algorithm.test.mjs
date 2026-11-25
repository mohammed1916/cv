import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Oracle 1: try every way to pick n/2 candies and keep the best number of distinct types.
function exhaustive(candies) {
  const n = candies.length
  const half = n / 2
  let best = 0
  for (let mask = 0; mask < 1 << n; mask++) {
    let picked = 0
    const types = new Set()
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) { picked++; types.add(candies[i]) }
    }
    if (picked === half) best = Math.max(best, types.size)
  }
  return best
}

// Oracle 2: a different formulation for any size. Sort, count distinct values, then cap.
function sortedOracle(candies) {
  const sorted = [...candies].sort((a, b) => a - b)
  let distinct = 0
  sorted.forEach((value, i) => { if (i === 0 || value !== sorted[i - 1]) distinct++ })
  return Math.min(distinct, candies.length / 2)
}

// Deterministic pseudo-random generator so the test is repeatable.
function generator(seed) {
  let state = seed
  return bound => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % bound
  }
}

test('exhaustive search agrees with the trace on small random arrays', () => {
  const next = generator(7)
  for (let trial = 0; trial < 300; trial++) {
    const length = 2 * (1 + next(4)) // even lengths 2..8
    const candies = Array.from({ length }, () => 1 + next(5))
    const run = buildTrace(parseInput(JSON.stringify(candies)))
    assert.equal(run.result, exhaustive(candies), JSON.stringify(candies))
  }
})

test('sorted oracle agrees with the trace on larger arrays', () => {
  const next = generator(99)
  for (let trial = 0; trial < 200; trial++) {
    const length = 2 * (1 + next(60))
    const candies = Array.from({ length }, () => next(40) - 20)
    const run = buildTrace(parseInput(JSON.stringify(candies)))
    assert.equal(run.result, sortedOracle(candies), JSON.stringify(candies))
  }
})

test('cases where the first half is not the right choice', () => {
  // Scanning only the first half would give 2 here; the real maximum is 3.
  assert.equal(buildTrace(parseInput('[1,1,2,2,3,3]')).result, 3)
  assert.equal(buildTrace(parseInput('[1,1,2,3]')).result, 2)
  assert.equal(buildTrace(parseInput('[8,8,8,8]')).result, 1)
})

test('rejects invalid input', () => {
  assert.throws(() => parseInput('[1,2,3]'), /even/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[1,"x"]'), /integer/)
  assert.throws(() => parseInput('[1]'), /between 2 and 10000/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[2,4,6,8]', '[1,1,2,2,3,3]', '[8,8,8,8]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'result')
    assert.equal(run.frames.at(-1).result, run.result)
    for (const frame of run.frames) {
      assert.ok(Object.keys(pythonLineMap).includes(String(frame.activeLine)))
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[3,9]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = ['[2,4,6,8]', '[1,1,2,2,3,3]', '[1,1,2,3]', '[8,8,8,8]', '[3,9]', '[-5,-5,0,7,7,9]']
  const script = `${python}\nimport json,sys\nprint(json.dumps([distribute_candies(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases.map(text => JSON.parse(text)))], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((text, index) => {
    assert.equal(results[index], sortedOracle(JSON.parse(text)), text)
  })
})
