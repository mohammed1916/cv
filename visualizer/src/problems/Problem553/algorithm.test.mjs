import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Rationals as [numerator, denominator] BigInt pairs.
const div = (p, q) => [p[0] * q[1], p[1] * q[0]]
const cmp = (p, q) => {
  const left = p[0] * q[1]
  const right = q[0] * p[1]
  return left < right ? -1 : left > right ? 1 : 0
}

// Independent oracle: every full binary bracketing of the array, keeping the best quotient.
function allValues(nums) {
  const memo = new Map()
  const values = (i, j) => {
    const key = `${i},${j}`
    if (memo.has(key)) return memo.get(key)
    let out
    if (i === j) out = [[BigInt(nums[i]), 1n]]
    else {
      out = []
      for (let k = i; k < j; k++) {
        for (const left of values(i, k)) for (const right of values(k + 1, j)) out.push(div(left, right))
      }
    }
    memo.set(key, out)
    return out
  }
  return values(0, nums.length - 1)
}

function bestValue(nums) {
  return allValues(nums).reduce((best, value) => (cmp(value, best) > 0 ? value : best))
}

// Evaluates a printed expression such as "1000/(100/10/2)" with exact rationals.
function evaluate(text) {
  let pos = 0
  const parseExpr = () => {
    let value = parseTerm()
    while (text[pos] === '/') { pos++; value = div(value, parseTerm()) }
    return value
  }
  const parseTerm = () => {
    if (text[pos] === '(') {
      pos++
      const value = parseExpr()
      assert.equal(text[pos], ')', 'expected )')
      pos++
      return value
    }
    const start = pos
    while (pos < text.length && /\d/.test(text[pos])) pos++
    assert.ok(pos > start, `expected a number at ${start} in ${text}`)
    return [BigInt(text.slice(start, pos)), 1n]
  }
  const value = parseExpr()
  assert.equal(pos, text.length, `trailing text in ${text}`)
  return value
}

const samples = [[1000], [1000, 100], [1000, 100, 10], [1000, 100, 10, 2], [2, 3, 4, 5], [840, 7, 3, 5, 2], [8, 8, 8, 8], [2, 2, 2, 2, 2, 2]]

test('the printed expression reaches the brute-force maximum for every sample', () => {
  for (const nums of samples) {
    const run = buildTrace(parseInput(JSON.stringify(nums)))
    assert.equal(cmp(evaluate(run.result), bestValue(nums)), 0, `nums=${nums.join(',')} result=${run.result}`)
  }
})

test('shape of the answer: one number, two numbers, and a bracketed chain for three or more', () => {
  assert.equal(buildTrace([17]).result, '17')
  assert.equal(buildTrace([81, 9]).result, '81/9')
  assert.equal(buildTrace([1000, 100, 10]).result, '1000/(100/10)')
})

test('input validation follows the official constraints', () => {
  assert.throws(() => parseInput('[]'), /1 to 10/)
  assert.throws(() => parseInput('[1,2]'), /between 2 and 1000/)
  assert.throws(() => parseInput('[2,3,4,5,6,7,8,9,10,11,12]'), /1 to 10/)
  assert.throws(() => parseInput('not json'), /JSON array/)
  assert.throws(() => parseInput('[2.5,3]'), /integers/)
})

test('random arrays of length 1 to 6 match the brute-force maximum', () => {
  let seed = 553
  const next = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed }
  for (let trial = 0; trial < 60; trial++) {
    const length = 1 + (next() % 6)
    const nums = Array.from({ length }, () => 2 + (next() % 60))
    const run = buildTrace(nums)
    assert.equal(cmp(evaluate(run.result), bestValue(nums)), 0, `nums=${nums.join(',')}`)
  }
})

test('frames name known phases and pseudocode lines, and the last frame returns the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const nums of samples) {
    const run = assertWorkspaceRun(algorithm, buildTrace(nums))
    assert.equal(run.frames.at(-1).phase, 'return')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(samples.flatMap(nums => buildTrace(nums).frames.map(frame => frame.activeLine)))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution produces the same expression as the solver', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([optimalDivision(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(samples)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  samples.forEach((nums, index) => assert.equal(results[index], buildTrace(nums).result, `nums=${nums.join(',')}`))
})
