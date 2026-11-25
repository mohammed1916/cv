import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle (brute force): every subsequence of nums1 and nums2 with the right lengths,
// every interleaving of the two picks, and the largest result. Only for small inputs.
function subsequences(nums, size) {
  const out = []
  const walk = (start, picked) => {
    if (picked.length === size) {
      out.push(picked)
      return
    }
    for (let i = start; i < nums.length; i += 1) walk(i + 1, [...picked, nums[i]])
  }
  walk(0, [])
  return out
}

function interleavings(a, b) {
  if (a.length === 0) return [b]
  if (b.length === 0) return [a]
  return [
    ...interleavings(a.slice(1), b).map(rest => [a[0], ...rest]),
    ...interleavings(a, b.slice(1)).map(rest => [b[0], ...rest]),
  ]
}

function oracle(nums1, nums2, k) {
  let best = null
  for (let take1 = 0; take1 <= k; take1 += 1) {
    const take2 = k - take1
    if (take1 > nums1.length || take2 > nums2.length) continue
    for (const a of subsequences(nums1, take1)) {
      for (const b of subsequences(nums2, take2)) {
        for (const merged of interleavings(a, b)) {
          const text = merged.join('')
          if (best === null || text > best) best = text
        }
      }
    }
  }
  return best ?? ''
}

const CASES = [
  { nums1: [5, 2, 9, 1, 7], nums2: [6, 8, 3, 9, 4], k: 7 },
  { nums1: [7, 2], nums2: [6, 9], k: 4 },
  { nums1: [8, 8, 2], nums2: [8, 8, 6], k: 4 },
  { nums1: [], nums2: [3, 7, 2, 9], k: 3 },
  { nums1: [3, 9], nums2: [], k: 2 },
  { nums1: [1], nums2: [0], k: 0 },
  { nums1: [0, 0, 0], nums2: [0], k: 2 },
  { nums1: [9, 9], nums2: [9, 9], k: 3 },
]

// Deterministic pseudo-random small cases, so failures are reproducible.
function randomCases(count, seed) {
  let state = seed
  const next = max => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state % max
  }
  const cases = []
  for (let c = 0; c < count; c += 1) {
    const n1 = next(4)
    const n2 = next(4)
    const nums1 = Array.from({ length: n1 }, () => next(10))
    const nums2 = Array.from({ length: n2 }, () => next(10))
    const k = next(n1 + n2 + 1)
    cases.push({ nums1, nums2, k })
  }
  return cases
}

test('every case matches the brute-force oracle', () => {
  for (const data of [...CASES, ...randomCases(150, 7)]) {
    const run = buildTrace(parseInput(JSON.stringify(data)))
    assert.equal(run.result.join(''), oracle(data.nums1, data.nums2, data.k), JSON.stringify(data))
  }
})

test('rejects malformed input, bad digits and out-of-range k', () => {
  assert.throws(() => parseInput('not json'), /Use \{/)
  assert.throws(() => parseInput('{"nums1":[1],"nums2":[10],"k":1}'), /0 through 9/)
  assert.throws(() => parseInput('{"nums1":[1],"nums2":[2],"k":3}'), /between 0 and/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const data of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(data))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).best, run.result)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(JSON.stringify(CASES[0]))).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...CASES, ...randomCases(60, 11)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([max_number(d['nums1'], d['nums2'], d['k']) for d in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((data, index) => {
    assert.equal(results[index].join(''), oracle(data.nums1, data.nums2, data.k), JSON.stringify(data))
  })
})
