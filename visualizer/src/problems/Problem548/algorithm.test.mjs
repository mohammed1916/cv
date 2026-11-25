import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, solveSplitArray, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every triple of cuts and sum each of the four parts directly.
function oracle(nums) {
  const n = nums.length
  const sum = (from, to) => { let total = 0; for (let x = from; x <= to; x++) total += nums[x]; return total }
  for (let i = 1; i < n; i++) {
    for (let j = i + 2; j < n; j++) {
      for (let k = j + 2; k < n - 1; k++) {
        const parts = [sum(0, i - 1), sum(i + 1, j - 1), sum(j + 1, k - 1), sum(k + 1, n - 1)]
        if (parts.every(part => part === parts[0])) return true
      }
    }
  }
  return false
}

function randomArray(length, seed, spread) {
  let state = seed
  return Array.from({ length }, () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff
    return (state % (2 * spread + 1)) - spread
  })
}

const PRESETS = [
  [2, 3, 9, 1, 4, 8, 5, 7, 2, 3],
  [4, 9, 4, 8, 4, 7, 4],
  [1, 2, 3, 4, 5, 6, 7],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
]

test('solver and trace match the triple-of-cuts oracle on presets and generated arrays', () => {
  for (const nums of PRESETS) {
    assert.equal(solveSplitArray(nums), oracle(nums), `preset ${nums}`)
    assert.equal(buildTrace(nums).result, oracle(nums), `trace ${nums}`)
  }
  for (let length = 1; length <= 12; length++) {
    for (let seed = 1; seed <= 40; seed++) {
      const nums = randomArray(length, seed * 31 + length, 2)
      assert.equal(solveSplitArray(nums), oracle(nums), `nums=${nums}`)
      assert.equal(buildTrace(nums).result, oracle(nums), `trace nums=${nums}`)
    }
  }
})

test('exhaustive arrays over {0,1,2} up to length 8 match the oracle', () => {
  for (let length = 1; length <= 8; length++) {
    const total = 3 ** length
    for (let code = 0; code < total; code++) {
      const nums = []
      let rest = code
      for (let x = 0; x < length; x++) { nums.push(rest % 3); rest = Math.floor(rest / 3) }
      assert.equal(solveSplitArray(nums), oracle(nums), `nums=${nums}`)
    }
  }
})

test('parser accepts JSON integer arrays and rejects other input', () => {
  assert.deepEqual(parseInput('[1,-2,3]'), [1, -2, 3])
  assert.throws(() => parseInput(''), /as JSON/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput('[1.5]'), /whole numbers/)
})

test('the trace is bounded by the labelled visual limit', () => {
  assert.throws(() => buildTrace(Array(VISUAL_LIMIT + 1).fill(0)), /Visual trace limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [...PRESETS, [1, 2, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    const last = run.frames.at(-1)
    assert.equal(last.phase, run.result ? 'found' : 'done')
    assert.equal(last.result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...PRESETS, randomArray(9, 5, 2), randomArray(11, 6, 3)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([split_array(a) for a in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${nums}`))
})
