import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/shortest-unsorted.js'

// Independent oracle: sort a copy, then the span between the first and last mismatched positions is the answer.
function oracle(nums) {
  const sorted = [...nums].sort((a, b) => a - b)
  let first = -1
  let last = -1
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== sorted[i]) {
      if (first === -1) first = i
      last = i
    }
  }
  return first === -1 ? 0 : last - first + 1
}

function sampleArrays() {
  let seed = 977
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  const arrays = []
  for (let k = 0; k < 400; k++) {
    const length = 1 + Math.floor(next() * 12)
    arrays.push(Array.from({ length }, () => Math.floor(next() * 9) - 4))
  }
  return arrays
}

test('matches the sort-and-compare oracle on deterministic random arrays', () => {
  for (const nums of sampleArrays()) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), JSON.stringify(nums))
  }
})

test('authored presets agree with the oracle', () => {
  for (const preset of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify(preset.nums))).result, oracle(preset.nums), preset.label)
  }
})

test('rejects malformed input and official bound violations', () => {
  assert.throws(() => parseInput('{"a":1}'), /must be an array/)
  assert.throws(() => parseInput('[]'), /between 1 and 10000/)
  assert.throws(() => parseInput('[1.5]'), /integer/)
  assert.throws(() => parseInput('[100001]'), /-100000 to 100000/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('the visual length limit is labelled as a visual limit', () => {
  assert.throws(() => buildTrace(Array(201).fill(1)), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the final frame carries the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.nums))))
    assert.equal(run.frames.at(-1).result, run.result)
    assert.equal(run.frames.filter(frame => frame.result !== null).length, 1)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 6, 4, 8, 10, 9, 15]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative arrays', () => {
  const inputs = [[1], [1, 2, 3, 4], [2, 6, 4, 8, 10, 9, 15], [6, 6, 6, 6], [17, 12, 7, 2], [1, 3, 2, 3, 3], ...sampleArrays().slice(0, 40)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_unsorted_subarray(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
