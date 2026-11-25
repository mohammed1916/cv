import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a linear scan. Valid because nums is strictly increasing, so there is at most one match.
function oracle(nums, target) {
  return nums.indexOf(target)
}

// Deterministic sorted, unique arrays within the official value range.
function makeCase(seed) {
  let state = seed >>> 0
  const next = (limit) => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state % limit }
  const length = 1 + next(12)
  const values = new Set()
  while (values.size < length) values.add(next(199) - 99)
  const nums = [...values].sort((a, b) => a - b)
  const target = next(2) === 0 ? nums[next(length)] : next(199) - 99
  return { nums, target }
}

test('result matches the linear-scan oracle on fixed and generated cases', () => {
  const fixed = [
    { nums: [-1, 0, 3, 5, 9, 12], target: 9 },
    { nums: [-1, 0, 3, 5, 9, 12], target: 2 },
    { nums: [5], target: 5 },
    { nums: [5], target: -5 },
    { nums: [1, 3], target: 3 },
    { nums: [1, 3], target: 4 },
  ]
  for (const input of fixed) {
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input.nums, input.target))
  }
  for (let seed = 1; seed <= 150; seed++) {
    const input = makeCase(seed)
    assert.equal(buildTrace(parseInput(JSON.stringify(input))).result, oracle(input.nums, input.target), `seed=${seed}`)
  }
})

test('rejects input outside the official constraints', () => {
  assert.throws(() => parseInput('{"nums":[1,1],"target":1}'), /strictly increasing/)
  assert.throws(() => parseInput('{"nums":[3,1],"target":1}'), /strictly increasing/)
  assert.throws(() => parseInput('{"nums":[],"target":1}'), /between 1 and 10000/)
  assert.throws(() => parseInput('{"nums":[1,2],"target":10000}'), /strictly between/)
  assert.throws(() => parseInput('{"nums":"x","target":1}'), /must be an array/)
})

test('frames name known phases and pseudocode lines, and the final frame reports the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ nums: [-1, 0, 3, 5, 9, 12], target: 9 }, { nums: [-1, 0, 3, 5, 9, 12], target: 2 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.foundIndex, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [1, 2, 3, 4], target: 3 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on fixed and generated cases', () => {
  const cases = [
    { nums: [-1, 0, 3, 5, 9, 12], target: 9 },
    { nums: [-1, 0, 3, 5, 9, 12], target: 2 },
    { nums: [5], target: 5 },
    ...Array.from({ length: 40 }, (_, k) => makeCase(300 + k)),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([search(c['nums'], c['target']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((input, index) => assert.equal(results[index], oracle(input.nums, input.target), `case ${index}`))
})

test('every authored preset parses, builds, and matches the oracle', async () => {
  const { default: presets } = await import('../../config/examples/binary-search.js')
  for (const preset of presets) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ nums: preset.nums, target: preset.target }))).result, oracle(preset.nums, preset.target), preset.label)
  }
})
