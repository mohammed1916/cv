import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Independent oracle: after each insert, sort the whole prefix and read its middle value(s).
function oracle(nums) {
  const medians = []
  for (let count = 1; count <= nums.length; count++) {
    const sorted = nums.slice(0, count).sort((a, b) => a - b)
    const low = sorted[Math.floor((count - 1) / 2)]
    const high = sorted[Math.floor(count / 2)]
    medians.push((low + high) / 2)
  }
  return medians
}

function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return state / 0x7fffffff
  }
}

function randomStream(random, length) {
  return Array.from({ length }, () => Math.floor(random() * 201) - 100)
}

const PRESETS = [
  [18, 3, 27, -4, 12, 35, 7, 21, 0, 16],
  [2, 5, 8, 11, 14, 17],
  [19, 15, 11, 7, 3],
  [6, 6, 6, 6, 6],
  [17],
]

test('random streams match the sort-the-prefix oracle', () => {
  const random = seeded(295)
  for (let trial = 0; trial < 200; trial++) {
    const nums = randomStream(random, 1 + Math.floor(random() * 30))
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.deepEqual(run.result, oracle(nums), `nums=${JSON.stringify(nums)}`)
  }
})

test('authored presets match the oracle and pass workspace validation', () => {
  for (const nums of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(nums))))
    assert.deepEqual(run.result, oracle(nums))
    assert.ok(run.frames.length > nums.length)
  }
})

test('every highlighted pseudocode line has a Python mapping', () => {
  const used = new Set(buildTrace(parseInput('[5, 1, 9, 2, 8]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('frames are complete snapshots that never share heap arrays', () => {
  const run = buildTrace(parseInput('[4, 1, 3]'))
  const first = run.frames[1].small
  first.push(999)
  assert.ok(!run.frames[2].small.includes(999))
})

test('rejects invalid streams', () => {
  assert.throws(() => parseInput('[]'), /at least one number/)
  assert.throws(() => parseInput('[1.5]'), /not an integer/)
  assert.throws(() => parseInput('[200000]'), /outside/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput('nope'), /JSON array of integers/)
})

test('Python solution agrees with the oracle on the presets and random streams', () => {
  const random = seeded(7)
  const streams = [...PRESETS, ...Array.from({ length: 25 }, () => randomStream(random, 1 + Math.floor(random() * 20)))]
  const script = `${python}\nimport json,sys\nresults=[]\nfor nums in json.loads(sys.argv[1]):\n    m=MedianFinder()\n    row=[]\n    for x in nums:\n        m.addNum(x)\n        row.append(m.findMedian())\n    results.append(row)\nprint(json.dumps(results))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(streams)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  streams.forEach((nums, index) => assert.deepEqual(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
