import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: check every contiguous subarray directly (no window, no two pointers).
function oracle(target, nums) {
  let best = Infinity
  for (let i = 0; i < nums.length; i++) {
    let sum = 0
    for (let j = i; j < nums.length; j++) {
      sum += nums[j]
      if (sum >= target) best = Math.min(best, j - i + 1)
    }
  }
  return best === Infinity ? 0 : best
}

// Small deterministic pseudo-random generator so failures are reproducible.
function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('random small arrays match the brute-force oracle', () => {
  const random = seeded(209)
  for (let trial = 0; trial < 300; trial++) {
    const length = 1 + Math.floor(random() * 9)
    const nums = Array.from({ length }, () => 1 + Math.floor(random() * 9))
    const target = 1 + Math.floor(random() * 40)
    const run = buildTrace(parseInput(`${target}, [${nums.join(',')}]`))
    assert.equal(run.result, oracle(target, nums), `target=${target} nums=${nums}`)
  }
})

test('the visual walkthrough agrees with the oracle on hand-picked cases', () => {
  const cases = [
    { target: 7, nums: [2, 3, 1, 2, 4, 3] },
    { target: 11, nums: [1, 2, 3, 4, 5] },
    { target: 20, nums: [3, 4, 6, 7] },
    { target: 100, nums: [1, 2, 3] },
    { target: 5, nums: [5] },
    { target: 5, nums: [4] },
  ]
  for (const { target, nums } of cases) {
    assert.equal(buildTrace({ target, nums }).result, oracle(target, nums), `target=${target}`)
  }
})

test('parseInput accepts the documented form and rejects invalid values', () => {
  assert.deepEqual(parseInput('7, [2,3,1]'), { target: 7, nums: [2, 3, 1] })
  assert.throws(() => parseInput('7 2 3'), /Use the form/)
  assert.throws(() => parseInput('0, [1]'), /target must be a positive integer/)
  assert.throws(() => parseInput('7, [1,0]'), /not a positive integer/)
  assert.throws(() => parseInput('7, [1,-2]'), /not a positive integer/)
  assert.throws(() => parseInput('7, []'), /at least one number/)
  assert.throws(() => parseInput(`7, [${Array(41).fill(1).join(',')}]`), /at most 40/)
})

test('frames name known phases and existing pseudocode lines, and never reference later state', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['7, [2,3,1,2,4,3]', '100, [1,2,3]', '5, [5]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    const bests = run.frames.map(frame => frame.best).filter(best => best !== null)
    for (let index = 1; index < bests.length; index++) assert.ok(bests[index] <= bests[index - 1], 'best never grows')
    run.frames.forEach(frame => {
      assert.ok(frame.left <= frame.right + 1, 'window never inverts')
      assert.equal(frame.nums.length, run.input.nums.length)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('7, [2,3,1,2]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [
    { target: 7, nums: [2, 3, 1, 2, 4, 3] },
    { target: 23, nums: [4, 9, 2, 7, 3, 11, 1, 8, 5] },
    { target: 30, nums: [2, 5, 8] },
    { target: 1, nums: [1] },
  ]
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([min_sub_array_len(c['target'], c['nums']) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.equal(results[index], oracle(c.target, c.nums), `case ${index}`))
})
