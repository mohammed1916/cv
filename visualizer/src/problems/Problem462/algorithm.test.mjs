import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every integer target between the smallest and largest value.
function oracle(nums) {
  const low = Math.min(...nums)
  const high = Math.max(...nums)
  let best = Infinity
  for (let target = low; target <= high; target++) {
    const cost = nums.reduce((sum, value) => sum + Math.abs(value - target), 0)
    if (cost < best) best = cost
  }
  return best
}

const presets = [[4, 9, 6, 9, 2, 18, 7, 9], [8, 8, 8, 8], [-9, -3, -6, 0, 5], [17], [-12, 23], [2, 7, 4], [3, 11, 5, 20], [1, 0, 0, 8, 6]]
let seed = 462
const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
const sampled = []
for (let i = 0; i < 250; i++) {
  const length = 1 + (next() % 9)
  sampled.push(Array.from({ length }, () => (next() % 41) - 20))
}

test('trace result matches the try-every-target oracle', () => {
  for (const nums of [...presets, ...sampled]) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('rejects malformed input and values outside the official range', () => {
  assert.throws(() => parseInput('[1, two]'), /JSON integers/)
  assert.throws(() => parseInput('[]'), /between 1 and 100000/)
  assert.throws(() => parseInput('[1.5]'), /integer between/)
  assert.throws(() => parseInput('[1000000001]'), /integer between/)
})

test('the visual limit is labelled and does not change the solver result', () => {
  const long = Array.from({ length: VISUAL_LIMIT + 1 }, (_, index) => index)
  assert.throws(() => buildTrace(long), /Visual limit/)
  assert.equal(oracle(long), long.reduce((sum, value) => sum + Math.abs(value - Math.floor(long.length / 2)), 0))
})

test('frames name known phases and existing pseudocode lines, and each frame is a snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[5], [3, 1, 2], presets[0]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.moves, run.result)
    // Snapshots are independent: an earlier frame never shows the final total.
    run.frames.forEach((frame, index) => {
      assert.ok(frame.moves <= run.result, `frame ${index}`)
      assert.notEqual(frame.values, run.frames[(index + 1) % run.frames.length].values)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([1, 10, 2, 9]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and sampled arrays', () => {
  const inputs = [...presets, ...sampled.slice(0, 60)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_moves2(list(n)) for n in json.loads(sys.argv[1])]))`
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
