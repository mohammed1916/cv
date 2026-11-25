import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solve, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/partition-equal-subset.js'

// Independent oracle: try every subset of the numbers (small inputs only) and look for half the total.
function oracle(nums) {
  const total = nums.reduce((a, b) => a + b, 0)
  if (total % 2 !== 0) return false
  const half = total / 2
  for (let mask = 0; mask < 1 << nums.length; mask++) {
    let sum = 0
    for (let k = 0; k < nums.length; k++) if (mask & (1 << k)) sum += nums[k]
    if (sum === half) return true
  }
  return false
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('solver and trace match the subset oracle on random small arrays', () => {
  const random = seeded(416)
  for (let trial = 0; trial < 400; trial++) {
    const length = 1 + Math.floor(random() * 9)
    const nums = Array.from({ length }, () => 1 + Math.floor(random() * 20))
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

test('the solver handles large official-range inputs beyond the visual trace limit', () => {
  const nums = Array(200).fill(100)
  assert.equal(solve(nums), true)
  assert.equal(solve([...Array(199).fill(100), 1]), false)
  assert.throws(() => buildTrace(nums), /Visual trace limit/)
})

test('frames carry complete reachable snapshots that never show later sums', () => {
  const run = buildTrace([1, 5, 11, 5])
  const target = run.frames.find(frame => frame.target !== null).target
  assert.equal(target, 11)
  run.frames.forEach(frame => {
    if (frame.target !== null) assert.equal(frame.reachable.length, target + 1)
  })
  const first = run.frames.find(frame => frame.phase === 'sweep')
  assert.deepEqual(first.newSums, [1])
  assert.equal(run.result, true)
})

test('parseInput rejects malformed input and official-constraint violations', () => {
  assert.throws(() => parseInput('[1,"2"]'), /JSON array of integers/)
  assert.throws(() => parseInput('[]'), /between 1 and 200/)
  assert.throws(() => parseInput('[0,2]'), /between 1 and 100/)
  assert.throws(() => parseInput('[101]'), /between 1 and 100/)
  assert.throws(() => parseInput(JSON.stringify(Array(201).fill(1))), /between 1 and 200/)
})

test('every frame names a known phase and an existing pseudocode line', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[2, 4, 7], [11, 11], [9], [3, 7, 2, 8, 6, 4, 5, 9]]) {
    assertWorkspaceRun(algorithm, buildTrace(nums))
  }
  const used = new Set(buildTrace([3, 7, 2, 8]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing Python map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [[2, 4, 7], [11, 11], [9], [2, 2, 2, 8], [3, 7, 2, 8, 6, 4, 5, 9]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_partition(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
