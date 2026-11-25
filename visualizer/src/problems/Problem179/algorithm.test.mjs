import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every ordering (small inputs only) and keep the largest concatenation as a BigInt.
function permutations(items) {
  if (items.length <= 1) return [items]
  return items.flatMap((item, index) =>
    permutations([...items.slice(0, index), ...items.slice(index + 1)]).map(rest => [item, ...rest]))
}

function oracle(nums) {
  const best = permutations(nums.map(String)).reduce((top, order) => {
    const value = BigInt(order.join(''))
    return value > top ? value : top
  }, -1n)
  return best.toString()
}

function lcg(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
}

const samples = [
  [10, 2],
  [3, 30, 34, 5, 9],
  [0, 0],
  [0],
  [1],
  [824, 938, 1399, 5607, 6973, 5703, 9609, 4398, 8247],
  [12, 121],
  [0, 9, 0],
  [999999999, 1000000000],
  [82, 8, 821, 90, 909, 34, 343, 0],
]
const smallSamples = samples.filter(list => list.length <= 7)

test('matches the all-orderings oracle on samples and seeded random arrays', () => {
  for (const nums of smallSamples) {
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
  const random = lcg(179)
  for (let round = 0; round < 150; round++) {
    const size = 1 + Math.floor(random() * 6)
    const nums = Array.from({ length: size }, () => Math.floor(random() * 40))
    assert.equal(buildTrace(parseInput(JSON.stringify(nums))).result, oracle(nums), JSON.stringify(nums))
  }
})

test('all-zero input collapses to a single zero, and invalid input is rejected', () => {
  assert.equal(buildTrace([0, 0, 0]).result, '0')
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[-1]'), /non-negative/)
  assert.throws(() => parseInput('[1.5]'), /non-negative integer/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('frames use known phases, existing pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-2).phase, 'join')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(samples[1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([largest_number(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(smallSamples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  smallSamples.forEach((nums, index) => assert.equal(results[index], oracle(nums), JSON.stringify(nums)))
})
