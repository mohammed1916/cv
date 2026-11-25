import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: add the requested values one by one.
function oracle(nums, left, right) {
  let total = 0
  for (let k = left; k <= right; k += 1) total += nums[k]
  return total
}

const PRESETS = [
  { nums: [4, -7, 12, 3, -2, 9, 5, -6, 8], left: 2, right: 7 },
  { nums: [-3, 8, 2, -5, 11], left: 0, right: 4 },
  { nums: [4, 9, -2, 7], left: 2, right: 2 },
  { nums: [6, -3, 8, 2], left: 0, right: 2 },
  { nums: [-100000, 100000], left: 0, right: 1 },
]

test('every range of several arrays matches the loop oracle', () => {
  for (const { nums } of PRESETS) {
    for (let left = 0; left < nums.length; left += 1) {
      for (let right = left; right < nums.length; right += 1) {
        const run = buildTrace(parseInput(JSON.stringify({ nums, left, right })))
        assert.equal(run.result, oracle(nums, left, right), `nums=${JSON.stringify(nums)} [${left},${right}]`)
      }
    }
  }
})

test('rejects inputs outside the official constraints and the visual cap', () => {
  assert.throws(() => parseInput('{"nums":[],"left":0,"right":0}'), /1 to 10\^4/)
  assert.throws(() => parseInput('{"nums":[1.5],"left":0,"right":0}'), /integer/)
  assert.throws(() => parseInput('{"nums":[100001],"left":0,"right":0}'), /-10\^5 to 10\^5/)
  assert.throws(() => parseInput('{"nums":[1,2],"left":1,"right":0}'), /0 <= left <= right/)
  assert.throws(() => parseInput('{"nums":[1,2],"left":0,"right":2}'), /0 <= left <= right/)
  assert.throws(() => parseInput(JSON.stringify({ nums: Array(41).fill(1), left: 0, right: 0 })), /Visual limit/)
})

test('frames name known phases, existing pseudocode lines, and a final result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    // Each build frame holds exactly the prefix known at that point.
    run.frames.filter(frame => frame.phase === 'build').forEach(frame => {
      assert.equal(frame.prefix.length, frame.index + 2)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(PRESETS[0]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([NumArray(c['nums']).sumRange(c['left'], c['right']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PRESETS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), PRESETS.map(({ nums, left, right }) => oracle(nums, left, right)))
})
