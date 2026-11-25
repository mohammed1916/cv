import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: place each value at its rotated index directly (no reversals).
function oracle(nums, k) {
  const n = nums.length
  const shift = k % n
  const out = new Array(n)
  nums.forEach((value, i) => { out[(i + shift) % n] = value })
  return out
}

function rng(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

test('matches the direct-placement oracle on exhaustive small cases and seeded random cases', () => {
  for (let n = 1; n <= 6; n++) {
    for (let k = 0; k <= 13; k++) {
      const nums = Array.from({ length: n }, (_, i) => i * 3 - 4)
      assert.deepEqual(buildTrace(parseInput(JSON.stringify({ nums, k }))).result, oracle(nums, k), `n=${n} k=${k}`)
    }
  }
  const random = rng(189)
  for (let trial = 0; trial < 200; trial++) {
    const n = 1 + Math.floor(random() * 20)
    const k = Math.floor(random() * 100000)
    const nums = Array.from({ length: n }, () => Math.floor(random() * 2000) - 1000)
    assert.deepEqual(buildTrace(parseInput(JSON.stringify({ nums, k }))).result, oracle(nums, k), `n=${n} k=${k}`)
  }
})

test('rejects inputs outside the official and visual limits', () => {
  assert.throws(() => parseInput('[1,2]'), /JSON object/)
  assert.throws(() => parseInput('{"nums":[],"k":1}'), /non-empty/)
  assert.throws(() => parseInput('{"nums":[1.5],"k":1}'), /32-bit/)
  assert.throws(() => parseInput('{"nums":[2147483648],"k":1}'), /32-bit/)
  assert.throws(() => parseInput('{"nums":[1],"k":-1}'), /0 to 100000/)
  assert.throws(() => parseInput(JSON.stringify({ nums: new Array(65).fill(1), k: 1 })), /visual limit/)
})

test('frames use known phases, existing pseudocode lines, and each snapshot holds its own array', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const examples = [
    { nums: [3, 8, 13, 18, 23, 28, 33, 38, 43], k: 4 },
    { nums: [2, 5, 8, 11], k: 10 },
    { nums: [4, 7, 10], k: 3 },
    { nums: [5, 9, 13], k: 0 },
    { nums: [17], k: 20 },
  ]
  for (const example of examples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(example))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.deepEqual(run.frames.at(-1).result, oracle(example.nums, example.k))
    // Each frame's array is an independent copy: the first frame still shows the original order.
    assert.deepEqual(run.frames[0].nums, example.nums)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[1,2,3,4,5],"k":2}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [
    { nums: [3, 8, 13, 18, 23, 28, 33, 38, 43], k: 4 },
    { nums: [2, 5, 8, 11], k: 10 },
    { nums: [4, 7, 10], k: 3 },
    { nums: [5, 9, 13], k: 0 },
    { nums: [17], k: 20 },
    { nums: [-1, 0, 1, 2, 3, 4], k: 7 },
  ]
  const script = `${python}\nimport json,sys\ncases = json.loads(sys.argv[1])\nout = []\nfor c in cases:\n    nums = list(c['nums'])\n    rotate(nums, c['k'])\n    out.append(nums)\nprint(json.dumps(out))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach((c, index) => assert.deepEqual(results[index], oracle(c.nums, c.k), `k=${c.k}`))
})
