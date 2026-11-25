import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: sort a copy in descending order and take position k.
function oracle(nums, k) {
  return [...nums].sort((a, b) => b - a)[k - 1]
}

const CASES = [
  { nums: [3, 2, 1, 5, 6, 4], k: 2 },
  { nums: [3, 2, 3, 1, 2, 4, 5, 5, 6], k: 4 },
  { nums: [1], k: 1 },
  { nums: [6, 6, 6, 6], k: 3 },
  { nums: [-5, -1, -9, 0, 7], k: 5 },
  { nums: [-10000, 10000], k: 1 },
  { nums: [4, 9, 2, 7], k: 1 },
  { nums: [4, 9, 2, 7], k: 4 },
]

// Deterministic pseudo-random cases so failures reproduce.
function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}
const random = seeded(2024)
for (let c = 0; c < 200; c++) {
  const length = 1 + Math.floor(random() * 12)
  const nums = Array.from({ length }, () => Math.floor(random() * 41) - 20)
  CASES.push({ nums, k: 1 + Math.floor(random() * length) })
}

test('kth largest matches the sort-based oracle on fixed and random cases', () => {
  for (const { nums, k } of CASES) {
    const run = buildTrace(parseInput(JSON.stringify({ nums, k })))
    assert.equal(run.result, oracle(nums, k), `nums=${JSON.stringify(nums)} k=${k}`)
  }
})

test('keep frames hold exactly the largest min(i+1, k) values seen so far, in heap order', () => {
  for (const { nums, k } of CASES) {
    const run = buildTrace({ nums, k })
    for (const frame of run.frames.filter(f => f.phase === 'keep')) {
      const expected = nums.slice(0, frame.i + 1).sort((a, b) => b - a).slice(0, k)
      assert.deepEqual([...frame.heap].sort((a, b) => b - a), expected)
      // Min-heap property: every parent is no larger than its children.
      frame.heap.forEach((value, index) => {
        for (const child of [2 * index + 1, 2 * index + 2]) {
          if (child < frame.heap.length) assert.ok(frame.heap[index] <= frame.heap[child])
        }
      })
    }
  }
})

test('rejects invalid input and the visual limit is reported separately', () => {
  assert.throws(() => parseInput('[1,2]'), /JSON|nums/)
  assert.throws(() => parseInput('{"nums":[1,2],"k":3}'), /k must/)
  assert.throws(() => parseInput('{"nums":[1.5],"k":1}'), /integer/)
  assert.throws(() => parseInput('{"nums":[20000],"k":1}'), /-10\^4/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array.from({ length: 13 }, (_, i) => i), k: 1 })), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the last frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const { nums, k } of CASES.slice(0, 10)) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ nums, k }))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).heap[0], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ nums: [5, 1, 4, 2], k: 2 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_kth_largest(c["nums"], c["k"]) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), CASES.map(({ nums, k }) => oracle(nums, k)))
})
