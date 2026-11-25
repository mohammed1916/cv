import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort both lists and merge them with two pointers.
// Equal values pair off one-for-one, so repeats are kept up to the smaller multiplicity.
function oracle(nums1, nums2) {
  const a = [...nums1].sort((x, y) => x - y)
  const b = [...nums2].sort((x, y) => x - y)
  const out = []
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { out.push(a[i]); i++; j++ }
    else if (a[i] < b[j]) i++
    else j++
  }
  return out
}

const CASES = [
  [[1, 2, 2, 1], [2, 2]],
  [[4, 9, 5], [9, 4, 9, 8, 4]],
  [[8, 3, 8, 5, 11, 3, 14, 8], [3, 8, 8, 2, 14, 14]],
  [[2, 6, 10], [3, 7, 11]],
  [[4, 4, 4, 4], [4, 4]],
  [[], [5, 9]],
  [[0], [0]],
  [[1000, 0, 7], [7, 1000, 1000]],
]

test('result equals the sorted-merge oracle as a multiset', () => {
  for (const [nums1, nums2] of CASES) {
    const run = buildTrace(parseInput(`${nums1.join(',')} | ${nums2.join(',')}`))
    assert.deepEqual([...run.result].sort((x, y) => x - y), oracle(nums1, nums2), `nums1=${nums1} nums2=${nums2}`)
  }
})

test('result keeps nums2 order and never exceeds either multiplicity', () => {
  const run = buildTrace(parseInput('4,4,4,4 | 4,4,9'))
  assert.deepEqual(run.result, [4, 4])
})

test('rejects malformed input and values outside 0..1000', () => {
  assert.throws(() => parseInput('1,2'), /separated by/)
  assert.throws(() => parseInput('1,x | 2'), /whole numbers/)
  assert.throws(() => parseInput('1001 | 2'), /between 0 and 1000/)
  assert.throws(() => parseInput('-1 | 2'), /between 0 and 1000/)
})

test('frames name known phases and existing pseudocode lines; last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [nums1, nums2] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${nums1.join(',')} | ${nums2.join(',')}`)))
    assert.deepEqual(run.frames.at(-1).result, run.result)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.result.length <= run.result.length, `frame ${index} is ahead of the result`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('1,2 | 2,3')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\ncases=json.loads(sys.argv[1])\nprint(json.dumps([intersect(a,b) for a,b in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  CASES.forEach(([nums1, nums2], index) => {
    assert.deepEqual([...results[index]].sort((x, y) => x - y), oracle(nums1, nums2), `case ${index}`)
  })
})
