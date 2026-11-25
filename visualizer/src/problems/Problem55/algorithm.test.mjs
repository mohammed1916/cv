import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: breadth-first search over indices, where each index can jump 1..nums[i] steps.
function oracle(nums) {
  const last = nums.length - 1
  const seen = new Set([0])
  const queue = [0]
  while (queue.length) {
    const at = queue.shift()
    if (at === last) return true
    for (let step = 1; step <= nums[at]; step++) {
      const next = at + step
      if (next <= last && !seen.has(next)) {
        seen.add(next)
        queue.push(next)
      }
    }
  }
  return seen.has(last)
}

// Deterministic pseudo-random arrays so failures reproduce.
function sampleArrays() {
  let seed = 12345
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const arrays = []
  for (let k = 0; k < 400; k++) {
    const length = 1 + Math.floor(next() * 8)
    arrays.push(Array.from({ length }, () => Math.floor(next() * 4)))
  }
  return arrays
}

test('matches the BFS oracle on deterministic random arrays', () => {
  for (const nums of sampleArrays()) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('authored walkthrough presets agree with the oracle', () => {
  const presets = [[3, 1, 2, 1, 4, 1, 0, 2, 1, 0], [7, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1], [0], [2, 1, 0, 4, 2, 1]]
  for (const nums of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('rejects malformed input and labels the visual limit', () => {
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('[]'), /at least one element/)
  assert.throws(() => parseInput('[1,-2]'), /non-negative integer/)
  assert.throws(() => parseInput('[1,2.5]'), /non-negative integer/)
  assert.throws(() => parseInput(JSON.stringify(Array(15).fill(1))), /Visual limit/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[0], [2, 3, 1, 1, 4], [2, 1, 0, 4]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).result, run.result)
    assert.equal(run.frames.filter(frame => frame.result !== null).length, 1)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 3, 1, 1, 4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = [[0], [7, 0, 0, 0, 0, 0], [2, 1, 0, 4, 2, 1], [1, 1, 1, 1, 1, 1], [3, 0, 0, 0], [0, 0]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_jump(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
