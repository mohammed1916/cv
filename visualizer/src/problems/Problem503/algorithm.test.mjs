import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: scan circularly from each position for the first larger value.
function oracle(nums) {
  const n = nums.length
  return nums.map((value, index) => {
    for (let step = 1; step < n; step += 1) {
      const candidate = nums[(index + step) % n]
      if (candidate > value) return candidate
    }
    return -1
  })
}

// Deterministic pseudo-random generator so failures are reproducible.
function rng(seed) {
  let state = seed >>> 0
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }
}

function randomArrays(count, seed) {
  const next = rng(seed)
  const arrays = []
  for (let k = 0; k < count; k += 1) {
    const length = 1 + Math.floor(next() * VISUAL_LIMIT)
    arrays.push(Array.from({ length }, () => Math.floor(next() * 11) - 5))
  }
  return arrays
}

const FIXED = [[1], [1, 2, 1], [5, 4, 3, 2, 1], [6, 6, 6, 6], [8, 3, 11, 5, 2, 9, 4, 7], [-1, -3, 2, -2], [1e9, -1e9, 0]]

test('trace result matches the circular-scan oracle on fixed and random arrays', () => {
  for (const nums of [...FIXED, ...randomArrays(400, 17)]) {
    const run = buildTrace(parseInput(nums.join(',')))
    assert.deepEqual(run.result, oracle(nums), `nums=${nums}`)
  }
})

test('rejects invalid input, official violations and the visual limit', () => {
  assert.throws(() => parseInput(''), /at least one integer/)
  assert.throws(() => parseInput('1,x'), /integer/)
  assert.throws(() => parseInput('1,2,1.5'), /integer/)
  assert.throws(() => parseInput('1000000001'), /10\^9/)
  assert.throws(() => parseInput(Array(VISUAL_LIMIT + 1).fill(1).join(',')), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, with complete snapshots', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of FIXED) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    assert.deepEqual(run.frames[0].result, new Array(nums.length).fill(-1))
    for (const frame of run.frames) assert.equal(frame.result.length, nums.length)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 1, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...FIXED, ...randomArrays(60, 99)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([next_greater_elements(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), `nums=${nums}`))
})
