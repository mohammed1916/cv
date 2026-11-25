import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: walk the restricted step graph from every start. A step is allowed when it
// lands on a value of the same sign and is not a self-loop. Revisiting an index in one walk is a cycle.
function oracle(nums) {
  const n = nums.length
  for (let start = 0; start < n; start++) {
    const forward = nums[start] > 0
    const seen = new Set()
    let current = start
    for (;;) {
      if (seen.has(current)) return true
      seen.add(current)
      const target = (((current + nums[current]) % n) + n) % n
      if ((nums[target] > 0) !== forward || target === current) break
      current = target
    }
  }
  return false
}

function sampleArrays() {
  const arrays = []
  let seed = 11
  const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed }
  for (let length = 1; length <= 7; length++) {
    for (let round = 0; round < 60; round++) {
      arrays.push(Array.from({ length }, () => {
        let value = 0
        while (value === 0) value = (next() % 7) - 3
        return value
      }))
    }
  }
  return arrays
}

test('solver agrees with the restricted-walk oracle on small arrays', () => {
  for (const nums of sampleArrays()) {
    assert.equal(buildTrace(nums).result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('representative cases: forward loop, mixed directions, self-loop, backward loop', () => {
  assert.equal(buildTrace([2, -1, 1, 2, 2]).result, true)
  assert.equal(buildTrace([-1, 2]).result, false)
  assert.equal(buildTrace([1, -1, 2, -2]).result, false)
  assert.equal(buildTrace([4, 4, 4, 4]).result, false)
  assert.equal(buildTrace([-2, -2, -2, -2, -2]).result, true)
})

test('parseInput enforces the official value range and the visual limit', () => {
  assert.deepEqual(parseInput('2, -1, 1'), [2, -1, 1])
  assert.throws(() => parseInput('0, 1'), /non-zero/)
  assert.throws(() => parseInput('1001'), /between -1000 and 1000/)
  assert.throws(() => parseInput(Array.from({ length: 17 }, () => 1).join(',')), /Visual limit/)
})

test('frames use known phases, existing pseudocode lines, and record the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[2, -1, 1, 2, 2], [1, -1, 2, -2], [4, 4, 4, 4]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).result, oracle(nums))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, -1, 1, 2, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('every mapped Python line points at a non-empty Python statement', () => {
  const lines = python.split('\n')
  for (const [pseudo, pythonLine] of Object.entries(pythonLineMap)) {
    assert.ok(lines[pythonLine - 1]?.trim(), `pseudocode ${pseudo} maps to empty Python line ${pythonLine}`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[2, -1, 1, 2, 2], [-1, 2], [1, -1, 2, -2], [4, 4, 4, 4], [-2, -2, -2, -2, -2], [2, 3, 1, 2, 2, 1, 3]]
  inputs.push(...sampleArrays().slice(0, 150))
  const script = `${python}\nimport json,sys\nprint(json.dumps([circular_array_loop(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
