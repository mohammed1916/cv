import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import authoredExamples from '../../config/examples/local--410.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: dynamic programming over prefixes. best[p][i] is the smallest possible
// largest part sum when the first i values form p non-empty parts.
function oracle(nums, k) {
  const n = nums.length
  const prefix = [0]
  for (const value of nums) prefix.push(prefix[prefix.length - 1] + value)
  const sumRange = (from, to) => prefix[to] - prefix[from]
  let best = Array.from({ length: n + 1 }, (_, i) => (i === 0 ? 0 : Infinity))
  for (let parts = 1; parts <= k; parts++) {
    const next = Array.from({ length: n + 1 }, () => Infinity)
    next[0] = 0
    for (let i = 1; i <= n; i++) {
      for (let j = 0; j < i; j++) {
        if (best[j] === Infinity) continue
        next[i] = Math.min(next[i], Math.max(best[j], sumRange(j, i)))
      }
    }
    best = next
  }
  return best[n]
}

function randomCase(seed, n) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state
  }
  const nums = Array.from({ length: n }, () => next() % 10)
  const k = 1 + (next() % Math.min(4, n))
  return { nums, k }
}

test('authored presets match the dynamic-programming oracle', () => {
  for (const example of authoredExamples) {
    const k = example.m
    assert.equal(buildTrace({ nums: example.nums, k }).result, oracle(example.nums, k), example.label)
  }
})

test('random small arrays with zeros and equal values match the oracle', () => {
  for (let seed = 1; seed <= 300; seed++) {
    const n = 1 + (seed % 8)
    const { nums, k } = randomCase(seed * 7919, n)
    assert.equal(buildTrace({ nums, k }).result, oracle(nums, k), `nums=${nums} k=${k}`)
  }
})

test('all-zero and single-part cases are handled', () => {
  assert.equal(buildTrace({ nums: [0, 0, 0], k: 2 }).result, 0)
  assert.equal(buildTrace({ nums: [5, 1, 4], k: 1 }).result, 10)
  assert.equal(buildTrace({ nums: [5, 1, 4], k: 3 }).result, 5)
})

test('parseInput reads the array and k, and enforces the official ranges', () => {
  assert.deepEqual(parseInput('[7, 2, 5]\n2'), { nums: [7, 2, 5], k: 2 })
  assert.throws(() => parseInput('1,2\n3'), /from 1 to min/)
  assert.throws(() => parseInput('1,-2\n1'), /integer from 0/)
  assert.throws(() => parseInput('1,2,3,4,5,6,7,8,9,10,11,12,13\n2'), /Visual limit/)
})

test('frames name known phases and pseudocode lines, and the search range only narrows', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const example of authoredExamples) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ nums: example.nums, k: example.m }))
    let previousWidth = Infinity
    run.frames.forEach(frame => {
      assert.ok(frame.lo <= frame.hi)
      const width = frame.hi - frame.lo
      assert.ok(width <= previousWidth, 'the range never widens')
      previousWidth = width
    })
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).lo, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [9, 3, 14, 2, 8], k: 2 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random cases', () => {
  const cases = authoredExamples.map(example => ({ nums: example.nums, k: example.m }))
  for (let seed = 1; seed <= 60; seed++) cases.push(randomCase(seed * 104729, 1 + (seed % 7)))
  const script = `${python}\nimport json,sys\nprint(json.dumps([split_array(c['nums'], c['k']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((testCase, index) => {
    assert.equal(results[index], oracle(testCase.nums, testCase.k), `nums=${testCase.nums} k=${testCase.k}`)
  })
})
