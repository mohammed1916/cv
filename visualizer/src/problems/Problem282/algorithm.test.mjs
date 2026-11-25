import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, addOperators, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every choice of gap symbol (concatenate, +, -, *) between digits,
// reject operands with a leading zero, then evaluate with normal precedence using BigInt.
const SYMBOLS = ['', '+', '-', '*']
function oracle(num, target) {
  const gaps = num.length - 1
  const out = []
  for (let code = 0; code < 4 ** gaps; code++) {
    const operands = [{ text: num[0], sign: '' }]
    let rest = code
    for (let g = 0; g < gaps; g++) {
      const symbol = SYMBOLS[rest % 4]
      rest = Math.floor(rest / 4)
      if (symbol === '') operands[operands.length - 1].text += num[g + 1]
      else operands.push({ text: num[g + 1], sign: symbol })
    }
    if (operands.some(o => o.text.length > 1 && o.text[0] === '0')) continue
    let total = 0n
    let term = BigInt(operands[0].text)
    for (const operand of operands.slice(1)) {
      const value = BigInt(operand.text)
      if (operand.sign === '*') term *= value
      else {
        total += term
        term = operand.sign === '-' ? -value : value
      }
    }
    total += term
    if (total === BigInt(target)) out.push(operands.map((o, i) => (i === 0 ? '' : o.sign) + o.text).join(''))
  }
  return out.sort()
}

const sorted = list => [...list].sort()

test('solver and traced run match the oracle on every digit string up to length 4 over a varied alphabet', () => {
  const alphabet = ['0', '1', '2', '5', '9']
  const strings = []
  let level = ['']
  for (let length = 1; length <= 4; length++) {
    level = level.flatMap(prefix => alphabet.map(d => prefix + d))
    strings.push(...level)
  }
  for (const num of strings) {
    for (const target of [-1, 0, 1, 6, 9, 10, 17, 25]) {
      const expected = oracle(num, target)
      assert.deepEqual(sorted(addOperators(num, target)), expected, `solver num=${num} target=${target}`)
      const run = buildTrace({ num, target })
      assert.deepEqual(sorted(run.result), expected, `trace num=${num} target=${target}`)
    }
  }
})

test('longer inputs up to the visual limit agree with the oracle', () => {
  for (const [num, target] of [['2345678', 100], ['1234567', 7], ['9999999', 0], ['1055300', 105]]) {
    assert.deepEqual(sorted(buildTrace({ num, target }).result), oracle(num, target), `num=${num}`)
  }
})

test('hand-checked authored cases', () => {
  assert.deepEqual(sorted(addOperators('12', 3)), ['1+2'])
  assert.deepEqual(sorted(addOperators('12', 2)), ['1*2'])
  assert.deepEqual(addOperators('4730', 12), [])
})

test('parseInput enforces the official constraints and labels the visual limit', () => {
  assert.deepEqual(parseInput('["2345", 17]'), { num: '2345', target: 17 })
  assert.throws(() => parseInput('["", 1]'), /1 and 10 digits|digits/)
  assert.throws(() => parseInput('["12a", 1]'), /decimal digits/)
  assert.throws(() => parseInput('["12345678901", 1]'), /between 1 and 10/)
  assert.throws(() => parseInput('["1", 2147483648]'), /32-bit/)
  assert.throws(() => parseInput('["1", 1.5]'), /32-bit/)
  assert.throws(() => parseInput('["12345678", 1]'), /Step view limit/)
  assert.throws(() => parseInput('not json'), /JSON/)
})

test('frames name known phases and existing pseudocode lines, and the final frame matches the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [num, target] of [['2345', 17], ['204', 8], ['123', 97], ['7', 7], ['0', 0]]) {
    const run = assertWorkspaceRun(algorithm, buildTrace({ num, target }))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.results, run.result)
    // Each snapshot only holds results recorded so far.
    run.frames.forEach((frame, index) => {
      assert.equal(frame.found, frame.results.length, `frame ${index}`)
      assert.ok(frame.results.length <= run.result.length, `frame ${index}`)
    })
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ num: '2345', target: 17 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const cases = [['2345', 17], ['204', 8], ['123', 97], ['7', 7], ['232', 8], ['105', 5], ['00', 0], ['4730', 12]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([sorted(add_operators(n, t)) for n, t in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  cases.forEach(([num, target], index) => assert.deepEqual(results[index], oracle(num, target), `num=${num} target=${target}`))
})
