import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: filter nums2 by membership in nums1, then drop duplicates.
function oracle(nums1, nums2) {
  return [...new Set(nums2.filter(v => nums1.includes(v)))].sort((a, b) => a - b)
}

const sorted = list => [...list].sort((a, b) => a - b)

test('presets match the membership oracle', () => {
  const cases = [
    { nums1: [8, 3, 8, 5, 11, 3, 14, 8], nums2: [3, 8, 8, 2, 14, 14] },
    { nums1: [2, 6, 10], nums2: [3, 7, 11] },
    { nums1: [4, 4, 4, 4], nums2: [4, 4] },
    { nums1: [], nums2: [5, 9] },
  ]
  for (const c of cases) {
    assert.deepEqual(sorted(buildTrace(parseInput(JSON.stringify(c))).result), oracle(c.nums1, c.nums2), JSON.stringify(c))
  }
})

test('every pair of arrays up to length 3 over values 0..3 matches the oracle', () => {
  const arrays = [[]]
  for (let len = 1; len <= 3; len++) {
    for (const prefix of arrays.filter(a => a.length === len - 1)) for (const v of [0, 1, 2, 3]) arrays.push([...prefix, v])
  }
  for (const nums1 of arrays) {
    for (const nums2 of arrays) {
      const run = buildTrace({ nums1, nums2 })
      assert.deepEqual(sorted(run.result), oracle(nums1, nums2), `nums1=${nums1} nums2=${nums2}`)
      assert.equal(new Set(run.result).size, run.result.length, 'result has no duplicates')
    }
  }
})

test('rejects bad JSON, non-arrays, out-of-range values and over-visual-limit arrays', () => {
  assert.throws(() => parseInput('[1,2]'), /must both be arrays/)
  assert.throws(() => parseInput('{"nums1":[1001],"nums2":[]}'), /0 to 1000/)
  assert.throws(() => parseInput('{"nums1":[-1],"nums2":[]}'), /0 to 1000/)
  assert.throws(() => parseInput(JSON.stringify({ nums1: new Array(17).fill(1), nums2: [] })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput('{"nums1":[1,2,2,1],"nums2":[2,2]}')))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.deepEqual(run.frames.at(-1).result, run.result)
  assert.deepEqual(run.frames[0].result, [])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"nums1":[4,9,5],"nums2":[9,4,9,8,4]}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [
    { nums1: [1, 2, 2, 1], nums2: [2, 2] },
    { nums1: [4, 9, 5], nums2: [9, 4, 9, 8, 4] },
    { nums1: [], nums2: [5, 9] },
    { nums1: [3, 3, 7], nums2: [7, 3, 1] },
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([sorted(intersection(c['nums1'], c['nums2'])) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, i) => assert.deepEqual(results[i], oracle(c.nums1, c.nums2), `python case ${i}`))
})
