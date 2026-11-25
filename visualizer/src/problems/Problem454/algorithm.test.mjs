import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'
import presets from '../../config/examples/4sum-ii.js'

// Independent oracle: enumerate every index tuple (i, j, k, l) and count those whose values sum to zero.
// No pair table is used, so it checks the solver's multiplicity bookkeeping directly.
function oracle(arrays) {
  const [a, b, c, d] = arrays
  let count = 0
  for (const x of a) for (const y of b) for (const z of c) for (const w of d) if (x + y + z + w === 0) count++
  return count
}

function lcg(seed) {
  let x = seed
  return () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648
}

test('presets and seeded random arrays match the tuple-enumeration oracle', () => {
  const rand = lcg(454)
  const cases = presets.map(preset => [preset.nums1, preset.nums2, preset.nums3, preset.nums4])
  for (let k = 0; k < 150; k++) {
    const length = 1 + Math.floor(rand() * 4)
    cases.push([0, 1, 2, 3].map(() => Array.from({ length }, () => -3 + Math.floor(rand() * 7))))
  }
  for (const arrays of cases) {
    assert.equal(buildTrace(arrays).result, oracle(arrays), JSON.stringify(arrays))
  }
})

test('parses four comma-separated lines and rejects malformed input', () => {
  assert.deepEqual(parseInput('1,2\n-2,-1\n-1,2\n0,2'), [[1, 2], [-2, -1], [-1, 2], [0, 2]])
  assert.throws(() => parseInput('1,2\n-2,-1\n-1,2'), /Enter four lines/)
  assert.throws(() => parseInput('1,2\n-2\n-1,2\n0,2'), /same length/)
  assert.throws(() => parseInput('1,x\n1,2\n1,2\n1,2'), /only comma-separated integers/)
})

test('frames pass the workspace contract and the table holds every pair from the first two arrays', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const preset of presets) {
    const arrays = [preset.nums1, preset.nums2, preset.nums3, preset.nums4]
    const run = assertWorkspaceRun(algorithm, buildTrace(arrays))
    const complete = run.frames.find(frame => frame.phase === 'map_complete')
    const stored = complete.pairs.reduce((sum, [, count]) => sum + count, 0)
    assert.equal(stored, arrays[0].length * arrays[1].length)
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.total, run.result)
  }
})

test('every pseudocode line used by a frame maps to a Python line', () => {
  const used = new Set(buildTrace(parseInput('1,2\n-2,-1\n-1,2\n0,2')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the tuple-enumeration oracle', () => {
  const cases = [
    ...presets.map(preset => [preset.nums1, preset.nums2, preset.nums3, preset.nums4]),
    [[0], [0], [0], [0]],
    [[1, -1], [1, -1], [-1, 1], [-1, 1]],
  ]
  const script = `${python}\nimport json, sys\nprint(json.dumps([four_sum_count(*c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((arrays, i) => assert.equal(results[i], oracle(arrays), JSON.stringify(arrays)))
})
