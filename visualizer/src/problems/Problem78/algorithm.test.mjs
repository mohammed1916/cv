import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/subsets.js'

// Independent oracle: every bitmask selects one subset. Compare as sorted keys, not by order.
function oracle(nums) {
  const subsets = []
  for (let mask = 0; mask < 1 << nums.length; mask++) {
    subsets.push(nums.filter((_, bit) => mask & (1 << bit)))
  }
  return subsets
}

const keyOf = subset => JSON.stringify(subset)
const sameSubsets = (actual, expected) => {
  assert.equal(actual.length, expected.length, 'subset count')
  assert.deepEqual(actual.map(keyOf).sort(), expected.map(keyOf).sort())
}

test('every array of up to four distinct values matches the bitmask oracle', () => {
  const pool = [-3, 0, 2, 7]
  for (let mask = 0; mask < 1 << pool.length; mask++) {
    const nums = pool.filter((_, bit) => mask & (1 << bit))
    sameSubsets(buildTrace(nums).result, oracle(nums))
  }
})

test('authored presets trace and satisfy the frame contract', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(preset.nums))))
    sameSubsets(run.result, oracle(preset.nums))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('the tree keeps one node per subset and each node matches its path', () => {
  const run = buildTrace([1, 2, 3])
  const last = run.frames.at(-1)
  assert.equal(last.nodes.length, 8)
  for (const node of last.nodes) {
    assert.equal(node.subset.length, node.depth)
    if (node.parent !== null) assert.ok(last.nodes[node.parent].subset.length < node.subset.length)
  }
})

test('rejects duplicates, out-of-range, oversize and malformed input', () => {
  assert.throws(() => parseInput('[1,1]'), /distinct/)
  assert.throws(() => parseInput('[1,2,3,4,5,6,7,8,9,10,11]'), /at most 10/)
  assert.throws(() => parseInput('[1,2,3,4,5,6,7]'), /Visual limit/)
  assert.throws(() => parseInput('[1,'), /JSON array/)
  assert.deepEqual(parseInput('[]'), [])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 2, 3]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[], [5], [1, 2], [-4, 1, 6, 11], [9, -1, 0], ...presets.map(preset => preset.nums)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([subsets(list(c)) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => sameSubsets(results[index], oracle(nums)))
})
