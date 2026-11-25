import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solve, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/local--414.js'

// Independent oracle: sort the distinct values in descending order.
function oracle(nums) {
  const distinct = [...new Set(nums)].sort((a, b) => b - a)
  return distinct.length >= 3 ? distinct[2] : distinct[0]
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('solver and trace match the sorted-distinct oracle on random arrays with repeats', () => {
  const random = seeded(414)
  for (let trial = 0; trial < 500; trial++) {
    const length = 1 + Math.floor(random() * 10)
    const nums = Array.from({ length }, () => Math.floor(random() * 9) - 4)
    assert.equal(solve(nums), oracle(nums), `solve ${JSON.stringify(nums)}`)
    assert.equal(buildTrace(nums).result, oracle(nums), `trace ${JSON.stringify(nums)}`)
  }
})

test('authored presets agree with the oracle and produce valid workspace runs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const nums = parseInput(JSON.stringify(preset.nums))
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.result, oracle(preset.nums), preset.label)
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('boundary values at the signed 32-bit limits are handled', () => {
  const nums = [2147483647, -2147483648, 1]
  assert.equal(buildTrace(nums).result, -2147483648)
  assert.equal(solve([1, 2, -2147483648]), -2147483648)
})

test('a duplicate of a tracked maximum is skipped, not counted as a new rank', () => {
  const run = buildTrace([5, 5, 4, 3])
  assert.equal(run.result, 3)
  assert.ok(run.frames.some(frame => frame.phase === 'skip' && frame.reason === 'duplicate'))
})

test('parseInput rejects malformed input and official-constraint violations', () => {
  assert.throws(() => parseInput('[1,2.5]'), /JSON array of integers/)
  assert.throws(() => parseInput('[]'), /between 1 and 10000/)
  assert.throws(() => parseInput('[2147483648]'), /signed 32-bit/)
  assert.throws(() => parseInput(JSON.stringify(Array(10001).fill(1))), /between 1 and 10000/)
})

test('every frame names a known phase and an existing pseudocode line', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[7], [4, 9, 2, 7], [6, 6, 6, 6], [12, 5, 18, 7, 12, 3, 9, 21, 6]]) {
    assertWorkspaceRun(algorithm, buildTrace(nums))
  }
  const used = new Set(buildTrace([1, 2, 3, 4]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing Python map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[7], [4, 9, 2, 7], [6, 6, 6, 6], [1, 2, -2147483648], [12, 5, 18, 7, 12, 3, 9, 21, 6]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([third_max(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
