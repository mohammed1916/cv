import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: for each index, count how many applications of nums it takes to return
// to that index (the cycle length through it). The answer is the maximum over all indices.
function oracle(nums) {
  let best = 0
  for (let start = 0; start < nums.length; start++) {
    let steps = 0
    let x = start
    do {
      x = nums[x]
      steps++
    } while (x !== start)
    best = Math.max(best, steps)
  }
  return best
}

// Seeded random permutations (Fisher-Yates with a fixed linear congruential generator).
function seededPermutations(count, maxLength) {
  let seed = 565
  const next = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  const out = []
  for (let t = 0; t < count; t++) {
    const n = 1 + Math.floor(next() * maxLength)
    const perm = Array.from({ length: n }, (_, i) => i)
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1))
      ;[perm[i], perm[j]] = [perm[j], perm[i]]
    }
    out.push(perm)
  }
  return out
}

test('hand-checked example: [5,4,0,3,1,6,2] has longest cycle 4', () => {
  assert.equal(buildTrace(parseInput('[5,4,0,3,1,6,2]')).result, 4)
  assert.equal(oracle([5, 4, 0, 3, 1, 6, 2]), 4)
})

test('single element and identity permutation', () => {
  assert.equal(buildTrace(parseInput('[0]')).result, 1)
  assert.equal(buildTrace(parseInput('[0,1,2,3,4]')).result, 1)
  assert.equal(buildTrace(parseInput('[1,2,3,4,5,0]')).result, 6)
})

test('seeded random permutations match the independent oracle', () => {
  for (const perm of seededPermutations(400, 16)) {
    assert.equal(buildTrace(perm).result, oracle(perm), `nums=${JSON.stringify(perm)}`)
  }
})

test('frames name known phases and existing pseudocode lines; the final frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[0]', '[2,0,4,6,1,7,3,5]', '[1,2,3,4,5,0]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).longest, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('[2,0,4,6,1,7,3,5]')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('parseInput rejects non-permutations and out-of-range values', () => {
  assert.throws(() => parseInput('[0,0]'), /unique/)
  assert.throws(() => parseInput('[1,2]'), /from 0 to 1/)
  assert.throws(() => parseInput('[]'), /between 1 and/)
  assert.throws(() => parseInput('{"a":1}'), /JSON array/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 17 }, (_, i) => i))), /Visual limit/)
})

test('Python solution agrees with the oracle (skipped when python3 is missing)', () => {
  const inputs = [...seededPermutations(80, 30), [0], [1, 0], [5, 4, 0, 3, 1, 6, 2]]
  const harness = `${python}
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([Solution().arrayNesting(c) for c in cases]))`
  let out
  try {
    out = execFileSync('python3', ['-c', harness, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((nums, index) => assert.equal(results[index], oracle(nums), `nums=${JSON.stringify(nums)}`))
})
