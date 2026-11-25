import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try all 4^n assignments of sticks to sides and look for four equal sums.
function oracle(sticks) {
  const total = sticks.reduce((sum, value) => sum + value, 0)
  if (total % 4 !== 0) return false
  const target = total / 4
  const n = sticks.length
  for (let mask = 0; mask < 4 ** n; mask++) {
    const sums = [0, 0, 0, 0]
    let rest = mask
    for (let i = 0; i < n; i++) {
      sums[rest % 4] += sticks[i]
      rest = Math.floor(rest / 4)
    }
    if (sums.every(sum => sum === target)) return true
  }
  return false
}

// Deterministic pseudo-random inputs with small values, so both answers occur.
function samples(count, maxLength) {
  let seed = 11
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
  return Array.from({ length: count }, () => {
    const length = 1 + Math.floor(next() * maxLength)
    return Array.from({ length }, () => 1 + Math.floor(next() * 6))
  })
}

test('trace answer matches the 4^n oracle on generated inputs', () => {
  let trues = 0
  let falses = 0
  for (const sticks of samples(300, 8)) {
    const expected = oracle(sticks)
    assert.equal(buildTrace(sticks).result, expected, JSON.stringify(sticks))
    if (expected) trues++
    else falses++
  }
  assert.ok(trues > 0 && falses > 0, 'samples should include both answers')
})

test('authored presets match the oracle', () => {
  assert.equal(buildTrace([2, 2, 3, 3, 4, 4, 5, 5]).result, true)
  assert.equal(buildTrace([2, 3, 4, 5, 7]).result, false)
  assert.equal(buildTrace([13, 1, 1, 1]).result, false)
  assert.equal(buildTrace([6, 6, 6, 6]).result, true)
})

test('rejects invalid input and the visual limit', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('[0,1]'), /positive integer/)
  assert.throws(() => parseInput('[1.5]'), /positive integer/)
  assert.throws(() => parseInput('[1,1,1,1,1,1,1,1,1]'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const sticks of [[2, 2, 3, 3, 4, 4, 5, 5], [2, 3, 4, 5, 7], [13, 1, 1, 1], [6, 6, 6, 6]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(sticks))
    assert.equal(run.frames.at(-1).phase, 'done')
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace([2, 2, 3, 3, 4, 4, 5, 5]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = [...samples(60, 7), [13, 1, 1, 1], [6, 6, 6, 6]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([makes_square(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((sticks, index) => assert.equal(results[index], oracle(sticks), JSON.stringify(sticks)))
})
