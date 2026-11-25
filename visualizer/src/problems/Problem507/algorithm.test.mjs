import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: literally sum every proper divisor by trying each candidate below num.
function oracle(num) {
  if (num < 2) return false
  let sum = 0
  for (let candidate = 1; candidate < num; candidate += 1) {
    if (num % candidate === 0) sum += candidate
  }
  return sum === num
}

const SAMPLE = [1, 2, 3, 4, 6, 9, 16, 25, 28, 29, 36, 49, 496, 8128, 33550336, 100000000, 99999999]

test('every number up to 3000 matches the literal divisor-sum oracle', () => {
  for (let num = 1; num <= 3000; num += 1) {
    assert.equal(buildTrace(parseInput(String(num))).result, oracle(num), `num=${num}`)
  }
})

test('sample numbers including the known perfect numbers match the oracle', () => {
  for (const num of SAMPLE) {
    assert.equal(buildTrace(parseInput(String(num))).result, oracle(num), `num=${num}`)
  }
})

test('rejects non-integers and official constraint violations', () => {
  assert.throws(() => parseInput('0'), /1 <= num/)
  assert.throws(() => parseInput('-6'), /positive whole number/)
  assert.throws(() => parseInput('2.5'), /positive whole number/)
  assert.throws(() => parseInput('100000001'), /10\^8/)
})

test('frames name known phases and existing pseudocode lines, and the final verdict is right', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const num of SAMPLE) {
    const run = assertWorkspaceRun(algorithm, buildTrace(num))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).isPerfect, oracle(num))
  }
})

test('the square-root divisor is counted once: 4 is not perfect and 36 has no double count', () => {
  assert.equal(buildTrace(4).result, false)
  assert.equal(buildTrace(36).result, false)
  const pairs = buildTrace(36).frames.filter(frame => frame.phase === 'pair').map(frame => frame.j)
  assert.ok(pairs.includes(6) && pairs.includes(9))
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(28).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [1, 2, 3, 4, 6, 28, 36, 496, 8128, 33550336, 1, 999, 1234]
  const script = `${python}\nimport json,sys\nprint(json.dumps([check_perfect_number(v) for v in json.loads(sys.argv[1])]))`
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
