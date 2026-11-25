import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Each pick call is a randomInt(1, count) draw. Fixed policies make the run deterministic.
const alwaysLow = () => (low) => low                       // count 1 draws 1, so every match replaces the answer
const alwaysHigh = () => (_low, high) => high              // only the first match (count 1) can be picked
const cycle = () => {
  let calls = 0
  return (low, high) => { calls += 1; return low + (calls % (high - low + 1)) }
}

// Exact probability oracle: enumerate every outcome of the independent draws
// (draw c equals 1 with probability 1/c) and sum the weight of each selected index.
function exactDistribution(k) {
  const weights = new Map()
  for (let mask = 0; mask < 2 ** k; mask++) {
    let weight = 1
    let answer = -1
    let valid = true
    for (let c = 1; c <= k; c++) {
      const picked = ((mask >> (c - 1)) & 1) === 1
      if (c === 1) {
        if (!picked) valid = false
        continue
      }
      weight *= picked ? 1 / c : 1 - 1 / c
    }
    if (!valid) continue
    for (let c = 1; c <= k; c++) if ((mask >> (c - 1)) & 1) answer = c - 1
    weights.set(answer, (weights.get(answer) ?? 0) + weight)
  }
  return weights
}

test('the kept index matches a direct evaluation of the drawn outcomes under fixed policies', () => {
  const nums = [8, 3, 8, 12, 5, 8, 3, 17, 8, 5]
  const parsed = parseInput(JSON.stringify({ nums, target: 8 }))
  assert.equal(buildTrace(parsed, alwaysLow()).result, 8)   // last match index
  assert.equal(buildTrace(parsed, alwaysHigh()).result, 0)  // first match index
  assert.equal(buildTrace(parsed, cycle()).result, 8)
})

test('each matching index is selected with probability 1/k (exact enumeration, k up to 5)', () => {
  for (let k = 1; k <= 5; k++) {
    const dist = exactDistribution(k)
    let total = 0
    for (let t = 0; t < k; t++) {
      const p = dist.get(t) ?? 0
      total += p
      assert.ok(Math.abs(p - 1 / k) < 1e-12, `k=${k} index=${t} p=${p}`)
    }
    assert.ok(Math.abs(total - 1) < 1e-12)
  }
})

test('frames name known phases and existing pseudocode lines, with snapshots of the count so far', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[19], [7, 7, 7, 7, 7], [2, 6, 10, 14, 18], [8, 3, 8, 12, 5, 8]]) {
    const target = nums[0]
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify({ nums, target })), cycle()))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    let previous = 0
    for (const frame of run.frames) {
      assert.ok(frame.count >= previous, 'count never decreases')
      previous = frame.count
      assert.equal(frame.matches.length, frame.count)
    }
  }
})

test('rejects inputs outside the official constraints', () => {
  assert.throws(() => parseInput('[1,2]'), /array of integers/)
  assert.throws(() => parseInput('{nums'), /JSON/)
  assert.throws(() => parseInput('{"nums":[],"target":1}'), /between 1 and 20000/)
  assert.throws(() => parseInput('{"nums":[1,2],"target":9}'), /appears in nums/)
  assert.throws(() => parseInput('{"nums":[2147483648],"target":2147483648}'), /32-bit/)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('{"nums":[1,2,1],"target":1}')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle under the same deterministic draw policies', () => {
  const driver = `
import random, json, sys
${python}
policy = sys.argv[1]
calls = [0]
def draw(low, high):
    calls[0] += 1
    if policy == 'low':
        return low
    if policy == 'high':
        return high
    return low + (calls[0] % (high - low + 1))
random.randint = draw
cases = json.loads(sys.argv[2])
print(json.dumps([Solution(c['nums']).pick(c['target']) for c in cases]))
`
  const cases = [
    { nums: [8, 3, 8, 12, 5, 8, 3, 17, 8, 5], target: 8 },
    { nums: [19], target: 19 },
    { nums: [7, 7, 7, 7, 7], target: 7 },
  ]
  let out
  try {
    const pairs = [['low', alwaysLow], ['high', alwaysHigh], ['cycle', cycle]]
    for (const [name, makePolicy] of pairs) {
      out = JSON.parse(execFileSync('python3', ['-c', driver, name, JSON.stringify(cases)], { encoding: 'utf8' }))
      const policy = makePolicy()  // one counter shared across cases, as in the Python driver
      const expected = cases.map(({ nums, target }) => buildTrace(parseInput(JSON.stringify({ nums, target })), policy).result)
      assert.deepEqual(out, expected, `policy=${name}`)
    }
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
})
