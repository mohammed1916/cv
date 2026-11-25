import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: list every distinct arrangement in ascending order, then take the one after
// the input, wrapping to the first arrangement. Shares no logic with the pivot-and-swap solver.
function distinctArrangements(values) {
  const sorted = [...values].sort((a, b) => a - b)
  const out = []
  const used = new Array(sorted.length).fill(false)
  const current = []
  const walk = () => {
    if (current.length === sorted.length) { out.push([...current]); return }
    let previous = null
    for (let k = 0; k < sorted.length; k++) {
      if (used[k] || sorted[k] === previous) continue
      previous = sorted[k]
      used[k] = true
      current.push(sorted[k])
      walk()
      current.pop()
      used[k] = false
    }
  }
  walk()
  return out
}

function oracle(nums) {
  const arrangements = distinctArrangements(nums)
  const key = values => values.join(',')
  const index = arrangements.findIndex(arrangement => key(arrangement) === key(nums))
  return index + 1 < arrangements.length ? arrangements[index + 1] : arrangements[0]
}

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const PRESETS = [
  [2, 6, 8, 7, 5, 4, 4, 1],
  [9, 7, 5, 3],
  [2, 4, 4, 3, 3],
  [2, 5, 7, 9],
  [6],
  [0, 100, 0, 100, 50],
  [1, 3, 3, 2, 2],
  [1, 3, 2],
]

test('every array of length 1 to 5 over the values 0..2 matches the arrangement oracle', () => {
  for (let n = 1; n <= 5; n++) {
    for (let code = 0; code < 3 ** n; code++) {
      const nums = []
      let x = code
      for (let k = 0; k < n; k++) { nums.push(x % 3); x = Math.floor(x / 3) }
      const run = assertWorkspaceRun(algorithm, buildTrace(nums))
      assert.deepEqual(run.result, oracle(nums), `input ${nums}`)
      assert.deepEqual(run.frames.at(-1).nums, run.result)
      assert.equal(run.frames.at(-1).phase, 'done')
    }
  }
})

test('presets match the oracle and frames are independent snapshots', () => {
  for (const nums of PRESETS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(nums))))
    assert.deepEqual(run.result, oracle(nums), `input ${nums}`)
  }
  const run = buildTrace([1, 3, 2])
  assert.deepEqual(run.frames[0].nums, [1, 3, 2])
  assert.deepEqual(run.result, [2, 1, 3])
  assert.notStrictEqual(run.frames[0].nums, run.frames.at(-1).nums)
})

test('the input array is not mutated by the trace', () => {
  const input = [1, 5, 1]
  buildTrace(input)
  assert.deepEqual(input, [1, 5, 1])
})

test('rejects malformed and out-of-range input', () => {
  for (const text of ['[]', '[101]', '[-1]', '[1.5]', '"ab"', '{}', '[1,"2"]']) assert.throws(() => parseInput(text))
  assert.deepEqual(parseInput('[3]'), [3])
})

test('Python solution agrees with the oracle on the presets', () => {
  const probe = 'import json,sys\np=json.load(sys.stdin)\nexec(p["source"])\nout=[]\nfor nums in p["cases"]:\n    out.append(nextPermutation(list(nums)))\nprint(json.dumps(out))'
  const result = spawnSync(process.env.PYTHON || 'python3', ['-c', probe], {
    input: JSON.stringify({ source: python, cases: PRESETS }), encoding: 'utf8',
  })
  if (result.error?.code === 'ENOENT') return // python3 is unavailable on this machine
  assert.equal(result.status, 0, result.stderr || result.error?.message)
  assert.deepEqual(JSON.parse(result.stdout), PRESETS.map(oracle))
})
