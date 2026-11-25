import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each query value, scan rightwards from its position in nums2.
function oracle(nums1, nums2) {
  return nums1.map(x => {
    for (let j = nums2.indexOf(x) + 1; j < nums2.length; j++) {
      if (nums2[j] > x) return nums2[j]
    }
    return -1
  })
}

function seededCases(seed, count, maxLength) {
  let state = seed
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
  const cases = []
  for (let k = 0; k < count; k++) {
    const length = 1 + Math.floor(next() * maxLength)
    const pool = Array.from({ length: length + 5 }, (_, i) => i * 3 + 1)
    const nums2 = pool.sort(() => next() - 0.5).slice(0, length)
    const nums1 = nums2.filter(() => next() < 0.5)
    if (nums1.length === 0) nums1.push(nums2[0])
    cases.push({ nums1, nums2 })
  }
  return cases
}

test('authored presets match the scan-right oracle', () => {
  const presets = [
    { nums1: [5, 12, 3, 15], nums2: [5, 2, 12, 3, 9, 15, 7, 18] },
    { nums1: [9, 5, 1], nums2: [9, 7, 5, 3, 1] },
    { nums1: [2, 6, 10], nums2: [2, 6, 10, 14] },
    { nums1: [17], nums2: [17] },
  ]
  for (const preset of presets) {
    assert.deepEqual(buildTrace(preset).result, oracle(preset.nums1, preset.nums2), JSON.stringify(preset))
  }
})

test('random cases with distinct values agree with the oracle', () => {
  for (const { nums1, nums2 } of seededCases(31, 300, VISUAL_LIMIT)) {
    assert.deepEqual(buildTrace({ nums1, nums2 }).result, oracle(nums1, nums2), `${nums1} in ${nums2}`)
  }
})

test('parser checks distinctness, subset, and length limits', () => {
  assert.deepEqual(parseInput('{"nums1":[4,1],"nums2":[1,3,4,2]}'), { nums1: [4, 1], nums2: [1, 3, 4, 2] })
  assert.throws(() => parseInput('{"nums1":[4,4],"nums2":[4,1]}'), /distinct/)
  assert.throws(() => parseInput('{"nums1":[9],"nums2":[1,3]}'), /also appear/)
  assert.throws(() => parseInput('{"nums1":[1,2,3],"nums2":[1,2]}'), /1 <= nums1.length/)
  assert.throws(() => buildTrace({ nums1: [0], nums2: Array.from({ length: VISUAL_LIMIT + 1 }, (_, i) => i) }), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ nums1: [4, 1, 2], nums2: [1, 3, 4, 2] }, { nums1: [17], nums2: [17] }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.answers, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums1: [1], nums2: [1, 3, 2] }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on presets and random cases', () => {
  const cases = [
    { nums1: [5, 12, 3, 15], nums2: [5, 2, 12, 3, 9, 15, 7, 18] },
    { nums1: [9, 5, 1], nums2: [9, 7, 5, 3, 1] },
    ...seededCases(37, 80, 60),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([next_greater_element(c['nums1'], c['nums2']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.nums1, c.nums2), JSON.stringify(c)))
})
