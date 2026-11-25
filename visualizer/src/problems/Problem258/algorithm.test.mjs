import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the digital-root closed form (0 stays 0; otherwise 1 + (n - 1) mod 9).
const oracle = num => (num === 0 ? 0 : 1 + ((num - 1) % 9))

// Deterministic pseudo-random values across the official range.
function samples(seed, count) {
  let state = seed
  const next = () => { state = (state * 1103515245 + 12345) % 2147483648; return state }
  return Array.from({ length: count }, () => next() % 2147483648)
}

test('every value from 0 to 3000 matches the digital-root oracle', () => {
  for (let num = 0; num <= 3000; num += 1) {
    assert.equal(buildTrace(parseInput(String(num))).result, oracle(num), `num=${num}`)
  }
})

test('random values up to 2^31 - 1 and the range end match the oracle', () => {
  for (const num of [...samples(4, 300), 2147483647, 1999999999, 10 ** 9]) {
    assert.equal(buildTrace(parseInput(String(num))).result, oracle(num), `num=${num}`)
  }
})

test('input parsing enforces the official range', () => {
  assert.throws(() => parseInput('-1'), /non-negative/)
  assert.throws(() => parseInput('1.5'), /non-negative/)
  assert.throws(() => parseInput('2147483648'), /2\^31/)
  assert.equal(parseInput(' 0 '), 0)
})

test('frames name known phases, valid pseudocode lines, and end with the single digit', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const num of [0, 7, 38, 98765, 9999, 2147483647]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(num))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.num, run.result)
    assert.ok(last.num < 10)
  }
})

test('every pseudocode line a frame highlights has a Python line', () => {
  const used = new Set(buildTrace(98765).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and boundary inputs', () => {
  const inputs = [0, 1, 9, 10, 19, 38, 7, 98765, 9999, 2147483647, ...samples(12, 40)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([add_digits(n) for n in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((num, index) => assert.equal(results[index], oracle(num), `num=${num}`))
})
