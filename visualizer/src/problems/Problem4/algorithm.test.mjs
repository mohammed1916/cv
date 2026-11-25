import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: merge the two arrays with a plain sort, then read the middle value(s).
function oracle(nums1, nums2) {
  const all = [...nums1, ...nums2].sort((a, b) => a - b)
  const mid = all.length / 2
  return all.length % 2 === 1 ? all[Math.floor(mid)] : (all[mid - 1] + all[mid]) / 2
}

function* samples(seed, count) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state }
  for (let k = 0; k < count; k++) {
    const make = () => {
      const length = next() % 9
      const values = Array.from({ length }, () => (next() % 41) - 20)
      return values.sort((a, b) => a - b)
    }
    const nums1 = make()
    const nums2 = make()
    if (nums1.length + nums2.length === 0) continue
    yield { nums1, nums2 }
  }
}

const toText = ({ nums1, nums2 }) => `${nums1.join(',')}\n${nums2.join(',')}`

test('matches the merge-and-sort oracle on fixed cases and seeded arrays', () => {
  const fixed = [
    { nums1: [1, 3], nums2: [2] }, { nums1: [1, 2], nums2: [3, 4] }, { nums1: [], nums2: [1] },
    { nums1: [0, 0], nums2: [0, 0] }, { nums1: [6, 6, 6], nums2: [6, 6] }, { nums1: [-9, -7, -5], nums2: [12, 18, 24, 30] },
    { nums1: [-12, -3, 4, 9, 18, 27, 36], nums2: [-8, 2, 11, 23] },
  ]
  for (const input of [...fixed, ...samples(17, 300)]) {
    const trace = buildTrace(parseInput(toText(input)))
    assert.equal(trace.result, oracle(input.nums1, input.nums2), JSON.stringify(input))
  }
})

test('rejects unsorted arrays, out-of-range values, empty input, and bad tokens', () => {
  assert.throws(() => parseInput('3,1\n2'), /sorted/)
  assert.throws(() => parseInput('1000001\n'), /between -1000000 and 1000000/)
  assert.throws(() => parseInput('\n'), /at least one value/)
  assert.throws(() => parseInput('1.5\n2'), /whole numbers/)
  assert.deepEqual(parseInput('1,3\n2'), { nums1: [1, 3], nums2: [2] })
  assert.deepEqual(parseInput('\n3,7'), { nums1: [], nums2: [3, 7] })
})

test('frames use known phases and pseudocode lines, and the last frame holds the median', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['1,3\n2', '-7,5,17\n1,8,24', '\n3,7,11,15']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.answer, run.result)
    run.frames.forEach(frame => assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`))
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = [
    { nums1: [1, 3], nums2: [2] }, { nums1: [1, 2], nums2: [3, 4] }, { nums1: [], nums2: [1] }, { nums1: [0, 0], nums2: [0, 0] },
    ...samples(4, 60),
  ]
  const script = `${python}\nimport json,sys\nprint(json.dumps([Solution().findMedianSortedArrays(p["nums1"], p["nums2"]) for p in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(p => oracle(p.nums1, p.nums2)))
})
