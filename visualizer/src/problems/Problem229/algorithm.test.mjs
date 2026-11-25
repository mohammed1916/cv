import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: tally every value with a Map and keep those with 3 * count > n.
function oracle(nums) {
  const counts = new Map()
  for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts]
    .filter(([, count]) => 3 * count > nums.length)
    .map(([value]) => value)
    .sort((a, b) => a - b)
}

// Deterministic generator so any failure reproduces exactly.
function generator(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

function randomArray(random) {
  const length = 1 + Math.floor(random() * 14)
  const alphabet = 1 + Math.floor(random() * 5)
  return Array.from({ length }, () => Math.floor(random() * alphabet) - 2)
}

test('solver matches the Map oracle on handcrafted and random arrays', () => {
  const handmade = [[1], [1, 2], [1, 1, 2, 2, 3, 3], [4, 9, 4, 7, 9, 4, 9, 4, 9], [8, 8, 8, 2, 3], [17], [0, 0, 0, 1, 1, 2, 2]]
  for (const nums of handmade) {
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
  const random = generator(229)
  for (let trial = 0; trial < 400; trial++) {
    const nums = randomArray(random)
    assert.deepEqual(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('rejects malformed input with a clear message', () => {
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[]'), /between 1 and/)
  assert.throws(() => parseInput('not json'), /JSON array of integers/)
})

test('frames name known phases and existing pseudocode lines, and the scan never looks ahead', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[1], [3, 3, 3, 1, 2], [4, 9, 4, 7, 9, 4, 9, 4, 9]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.processed >= previous, 'processed never decreases')
      assert.ok(frame.processed <= nums.length, 'processed never exceeds n')
      previous = frame.processed
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([4, 9, 4, 7, 9, 4, 9, 4, 9]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [[1], [4, 9, 4, 7, 9, 4, 9, 4, 9], [1, 2, 3, 4, 5, 6], [8, 8, 8, 2, 3], [17], [0, 0, 1, 1, 2, 2, 2]]
  const random = generator(7)
  for (let trial = 0; trial < 60; trial++) cases.push(randomArray(random))
  const script = `${python}\nimport json,sys\nprint(json.dumps([majority_element(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), JSON.stringify(nums)))
})
