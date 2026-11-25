import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subset of strings and keep the largest one whose zero and one
// totals fit the budget.
function oracle({ strs, m, n }) {
  let best = 0
  for (let mask = 0; mask < 2 ** strs.length; mask++) {
    let zeros = 0
    let ones = 0
    let count = 0
    strs.forEach((text, index) => {
      if (mask & (1 << index)) {
        count++
        const z = [...text].filter(char => char === '0').length
        zeros += z
        ones += text.length - z
      }
    })
    if (zeros <= m && ones <= n) best = Math.max(best, count)
  }
  return best
}

// Deterministic pseudo-random cases with small budgets.
function cases(count) {
  let seed = 3
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
  return Array.from({ length: count }, () => {
    const size = 1 + Math.floor(next() * 7)
    const strs = Array.from({ length: size }, () => {
      const length = 1 + Math.floor(next() * 4)
      return Array.from({ length }, () => (next() < 0.5 ? '0' : '1')).join('')
    })
    return { strs, m: Math.floor(next() * 6), n: Math.floor(next() * 6) }
  })
}

test('trace result matches the subset oracle on generated cases', () => {
  for (const data of cases(250)) {
    assert.equal(buildTrace(data).result, oracle(data), JSON.stringify(data))
  }
})

test('authored presets match the subset oracle', () => {
  const presets = [
    { strs: ['01', '001', '110', '0001', '11', '0', '1010', '1'], m: 6, n: 5 },
    { strs: ['1', '11', '0', '01'], m: 0, n: 3 },
    { strs: ['0', '00', '1', '10'], m: 3, n: 0 },
    { strs: ['000', '111'], m: 1, n: 1 },
  ]
  for (const data of presets) assert.equal(buildTrace(data).result, oracle(data))
})

test('rejects invalid input and visual limits', () => {
  assert.throws(() => parseInput('[]'), /object/)
  assert.throws(() => parseInput('{"strs":[],"m":1,"n":1}'), /at least one/)
  assert.throws(() => parseInput('{"strs":["12"],"m":1,"n":1}'), /0 and 1/)
  assert.throws(() => parseInput('{"strs":["1"],"m":-1,"n":1}'), /whole number/)
  assert.throws(() => parseInput('{"strs":["1"],"m":9,"n":1}'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ strs: ['10', '0001', '111001'], m: 5, n: 3 }))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).dp[5][3], run.result)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ strs: ['01', '1'], m: 2, n: 2 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = cases(60)
  const script = `${python}\nimport json,sys\nprint(json.dumps([find_max_form(c['strs'], c['m'], c['n']) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((data, index) => assert.equal(results[index], oracle(data), JSON.stringify(data)))
})
