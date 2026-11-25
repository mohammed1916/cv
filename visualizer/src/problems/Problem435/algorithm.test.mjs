import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle 1: the largest set of pairwise non-overlapping intervals by dynamic
// programming over start order. Removals = n - largest set. Touching intervals may both stay.
function oracleDp(pairs) {
  const sorted = [...pairs].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const best = []
  for (let i = 0; i < sorted.length; i++) {
    let value = 1
    for (let j = 0; j < i; j++) if (sorted[j][1] <= sorted[i][0]) value = Math.max(value, best[j] + 1)
    best.push(value)
  }
  return pairs.length - Math.max(...best)
}

// Independent oracle 2: exhaustive subset check for small inputs.
function oracleBrute(pairs) {
  let most = 0
  for (let mask = 0; mask < 1 << pairs.length; mask++) {
    const chosen = pairs.filter((_, i) => mask & (1 << i))
    const ok = chosen.every((a, i) => chosen.every((b, j) => i === j || a[1] <= b[0] || b[1] <= a[0]))
    if (ok) most = Math.max(most, chosen.length)
  }
  return pairs.length - most
}

function randomPairs(seed, count, span) {
  let state = seed
  const next = () => (state = (state * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
  return Array.from({ length: count }, () => {
    const start = Math.floor(next() * span)
    return [start, start + 1 + Math.floor(next() * (span / 3))]
  })
}

test('small random inputs match the exhaustive oracle and the DP oracle', () => {
  for (let seed = 1; seed <= 150; seed++) {
    const pairs = randomPairs(seed, 1 + (seed % 10), 30)
    const run = buildTrace(parseInput(JSON.stringify(pairs)))
    assert.equal(run.result, oracleBrute(pairs), `brute seed ${seed}`)
    assert.equal(run.result, oracleDp(pairs), `dp seed ${seed}`)
  }
})

test('larger random inputs match the DP oracle', () => {
  for (let seed = 200; seed < 260; seed++) {
    const pairs = randomPairs(seed, 40, 500)
    assert.equal(buildTrace(parseInput(JSON.stringify(pairs))).result, oracleDp(pairs), `seed ${seed}`)
  }
})

test('boundary cases: touching intervals stay, all overlap, one interval, and identical ends', () => {
  assert.equal(buildTrace(parseInput('[[1,3],[3,6],[6,10]]')).result, 0)
  assert.equal(buildTrace(parseInput('[[2,9],[3,8],[4,7]]')).result, 2)
  assert.equal(buildTrace(parseInput('[[4,9]]')).result, 0)
  assert.equal(buildTrace(parseInput('[[1,5],[2,5],[3,5]]')).result, 2)
  assert.equal(buildTrace(parseInput('[[-50000,-49999],[49999,50000]]')).result, 0)
})

test('parser rejects malformed pairs, bad order and out-of-range values', () => {
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[]'), /at least one/)
  assert.throws(() => parseInput('[[1,2,3]]'), /pair/)
  assert.throws(() => parseInput('[[1.5,3]]'), /whole numbers/)
  assert.throws(() => parseInput('[[3,3]]'), /start < end/)
  assert.throws(() => parseInput('[[1,50001]]'), /-50000 to 50000/)
  assert.throws(() => parseInput(JSON.stringify(Array.from({ length: 41 }, (_, i) => [i, i + 1]))), /visual limit/)
})

test('frames name known phases and pseudocode lines, and the workspace contract accepts them', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['[[1,5],[2,3],[3,7],[6,9],[8,11],[11,14]]', '[[4,9]]']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).removedCount, run.result)
    // Snapshots are independent: the first frame keeps nothing.
    assert.deepEqual(run.frames[0].kept, [])
  }
})

test('the Python greedy agrees with the oracle on the same inputs', () => {
  const cases = Array.from({ length: 50 }, (_, index) => randomPairs(index + 900, 1 + (index % 12), 60))
  const harness = `${python}
import json, sys
cases = json.loads(sys.argv[1])
print(json.dumps([erase_overlap_intervals([list(p) for p in c]) for c in cases]))`
  let output
  try {
    output = execFileSync('python3', ['-c', harness, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(output)
  cases.forEach((pairs, index) => assert.equal(answers[index], oracleDp(pairs), `case ${index}`))
})
