import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: count occurrences and return the value that appears twice or more.
function oracle(nums) {
  const counts = {}
  for (const value of nums) counts[value] = (counts[value] ?? 0) + 1
  return Number(Object.keys(counts).find(key => counts[key] >= 2))
}

const solve = nums => buildTrace(parseInput(JSON.stringify(nums))).result

// Random valid input: a permutation of 1..n with one extra copy of a random value, then shuffled.
function randomValid(seed, n) {
  let state = seed
  const rnd = m => { state = (state * 1103515245 + 12345) & 0x7fffffff; return (state >> 16) % m }
  const values = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i -= 1) { const j = rnd(i + 1); [values[i], values[j]] = [values[j], values[i]] }
  values.push(values[rnd(n)])
  for (let i = values.length - 1; i > 0; i -= 1) { const j = rnd(i + 1); [values[i], values[j]] = [values[j], values[i]] }
  return values
}

test('sample inputs return the repeated value', () => {
  assert.equal(solve([5, 8, 2, 6, 9, 3, 7, 4, 1, 6]), 6)
  assert.equal(solve([3, 3, 3, 3]), 3)
  assert.equal(solve([1, 4, 2, 3, 1]), 1)
  assert.equal(solve([1, 1]), 1)
})

test('random valid inputs match the counting oracle', () => {
  for (let seed = 1; seed <= 300; seed += 1) {
    const nums = randomValid(seed, 1 + (seed % 15))
    assert.equal(solve(nums), oracle(nums), JSON.stringify(nums))
  }
})

test('rejects inputs outside the official shape', () => {
  assert.throws(() => parseInput('[1]'), /at least two/)
  assert.throws(() => parseInput('[0,1,2]'), /between 1 and 2/)
  assert.throws(() => parseInput('[1,1,2,2]'), /exactly one/i)
  assert.throws(() => parseInput('[1.5,1]'), /integer/)
  assert.throws(() => parseInput('nope'), /JSON/)
})

test('frames name known phases and existing pseudocode lines, and finish with the duplicate', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of [[5, 8, 2, 6, 9, 3, 7, 4, 1, 6], [1, 1], [3, 3, 3, 3]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(JSON.stringify(nums))))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
    for (const frame of run.frames) assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
  }
})

test('Python solution agrees with the oracle', t => {
  try {
    execFileSync('python3', ['--version'], { stdio: 'ignore' })
  } catch {
    t.skip('python3 is not installed')
    return
  }
  const cases = [[5, 8, 2, 6, 9, 3, 7, 4, 1, 6], [3, 3, 3, 3], [1, 4, 2, 3, 1], [1, 1], randomValid(21, 12), randomValid(22, 9)]
  const script = `${python}\nimport json, sys\nprint(json.dumps([find_duplicate(case) for case in json.loads(sys.argv[1])]))`
  const out = JSON.parse(execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' }))
  cases.forEach((nums, index) => assert.equal(out[index], oracle(nums), JSON.stringify(nums)))
})
