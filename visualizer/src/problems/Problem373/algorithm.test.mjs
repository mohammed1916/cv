import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every index pair, sort by sum, and take the first k sums.
function oracleSums(nums1, nums2, k) {
  const sums = []
  for (const a of nums1) for (const b of nums2) sums.push(a + b)
  return sums.sort((x, y) => x - y).slice(0, k)
}

const CASES = [
  { nums1: [-6, -1, 4, 9, 15], nums2: [-3, 2, 8, 13], k: 8 },
  { nums1: [2, 2, 5], nums2: [1, 1, 4], k: 6 },
  { nums1: [3, 8], nums2: [7], k: 5 },
  { nums1: [4], nums2: [9], k: 1 },
  { nums1: [1, 7, 11], nums2: [2, 4, 6], k: 3 },
  { nums1: [1, 2], nums2: [3], k: 10 },
  { nums1: [-1000000000, 0, 1000000000], nums2: [-1000000000, 1000000000], k: 6 },
]

test('pair sums match the brute-force oracle, and every pair is distinct and valid', () => {
  for (const { nums1, nums2, k } of CASES) {
    const run = buildTrace({ nums1, nums2, k })
    assert.deepEqual(run.result.map(([a, b]) => a + b), oracleSums(nums1, nums2, k), JSON.stringify({ nums1, nums2, k }))
    const seen = new Set()
    for (const [a, b] of run.result) {
      assert.ok(nums1.includes(a) && nums2.includes(b))
    }
    const indexPairs = run.frames.filter(frame => frame.phase === 'emit').map(frame => frame.emitted.at(-1).join(','))
    for (const key of indexPairs) {
      assert.ok(!seen.has(key), `duplicate pair ${key}`)
      seen.add(key)
    }
  }
})

test('a deterministic sweep of sorted arrays matches the oracle sums', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const nums1 = Array.from({ length: 1 + (seed % 5) }, (_, i) => i * 3 - seed)
    const nums2 = Array.from({ length: 1 + ((seed * 7) % 4) }, (_, i) => (i * seed) % 11 - 4)
    nums2.sort((a, b) => a - b)
    const k = 1 + (seed * 5) % 12
    const run = buildTrace({ nums1, nums2, k })
    assert.deepEqual(run.result.map(([a, b]) => a + b), oracleSums(nums1, nums2, k), `seed=${seed}`)
  }
})

test('parseInput accepts the authored text form and rejects invalid input', () => {
  assert.deepEqual(parseInput('1,7,11 ; 2,4,6 ; 3'), { nums1: [1, 7, 11], nums2: [2, 4, 6], k: 3 })
  assert.deepEqual(parseInput('[1] ; [9] ; 1'), { nums1: [1], nums2: [9], k: 1 })
  assert.throws(() => parseInput('1 ; 2'), /semicolons/)
  assert.throws(() => parseInput(' ; 2 ; 1'), /at least one/)
  assert.throws(() => parseInput('3,1 ; 2 ; 1'), /sorted/)
  assert.throws(() => parseInput('1 ; 2 ; 0'), /between 1 and 10\^4/)
  assert.throws(() => parseInput('1 ; 2 ; 10001'), /between 1 and 10\^4/)
  assert.throws(() => parseInput('1.5 ; 2 ; 1'), /not an integer/)
  assert.throws(() => parseInput('1000000001 ; 2 ; 1'), /10\^9/)
})

test('frames name known phases and existing pseudocode lines, and snapshots are independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, run.result)
    // An earlier frame never shows a later result.
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.result.length >= previous)
      previous = frame.result.length
    }
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums1: [1, 7, 11], nums2: [2, 4, 6], k: 5 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution returns the oracle sums and the same pairs as the trace', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([k_smallest_pairs(c["nums1"], c["nums2"], c["k"]) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach((input, index) => {
    assert.deepEqual(results[index].map(([a, b]) => a + b), oracleSums(input.nums1, input.nums2, input.k), `case ${index}`)
    assert.deepEqual(results[index], buildTrace(input).result, `case ${index} pairs`)
  })
})
