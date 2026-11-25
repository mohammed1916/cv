import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a recursive-descent parser (grammar: expr = term (op term)*, term = [-] atom,
// atom = number | "(" expr ")"). It does not use a stack, so it is a different formulation from the solver.
function oracle(text) {
  const t = text.replace(/\s+/g, '')
  let i = 0
  const expr = () => {
    let value = term()
    while (t[i] === '+' || t[i] === '-') {
      const op = t[i++]
      const right = term()
      value = op === '+' ? value + right : value - right
    }
    return value
  }
  const term = () => {
    let sign = 1
    if (t[i] === '-') { sign = -1; i++ }
    return sign * atom()
  }
  const atom = () => {
    if (t[i] === '(') {
      i++
      const value = expr()
      i++
      return value
    }
    let n = 0
    while (i < t.length && t[i] >= '0' && t[i] <= '9') n = n * 10 + Number(t[i++])
    return n
  }
  return expr() || 0
}

// Deterministic generator of valid expressions (no unary plus, no two operators in a row).
let seed = 20241
const rand = n => {
  seed = (seed * 1103515245 + 12345) % 2147483648
  return seed % n
}
function genExpr(depth, unaryOk) {
  let s = genTerm(depth, unaryOk)
  const extra = rand(4)
  for (let k = 0; k < extra; k++) s += ' '.repeat(rand(2)) + (rand(2) ? '+' : '-') + ' '.repeat(rand(2)) + genTerm(depth, false)
  return s
}
function genTerm(depth, unaryOk) {
  const unary = unaryOk && rand(3) === 0 ? '-' : ''
  if (depth > 0 && rand(3) === 0) return `${unary}(${genExpr(depth - 1, true)})`
  return unary + String(rand(100))
}

test('hand-checked expressions match the recursive-descent oracle', () => {
  const cases = [
    ['1 + 1', 2],
    [' 2-1 + 2 ', 3],
    ['(1+(4+5+2)-3)+(6+8)', 23],
    ['-(8-13)+4', 9],
    ['19-(8-(6-2))', 15],
    ['347', 347],
    [' 0 - ( 9 - 9 ) ', 0],
  ]
  for (const [text, expected] of cases) {
    assert.equal(buildTrace(parseInput(text)).result, expected, text)
    assert.equal(oracle(text), expected, `oracle ${text}`)
  }
})

test('generated valid expressions match the oracle', () => {
  let checked = 0
  for (let n = 0; n < 400; n++) {
    const text = genExpr(3, true)
    if (text.length > VISUAL_LIMIT) continue
    assert.equal(buildTrace(parseInput(text)).result, oracle(text), `expression ${text}`)
    checked++
  }
  assert.ok(checked > 200, `only ${checked} generated expressions fit the visual limit`)
})

test('rejects invalid characters, unary plus, doubled operators and unbalanced parentheses', () => {
  assert.throws(() => parseInput('1 * 2'), /only digits/)
  assert.throws(() => parseInput('+1'), /unary/)
  assert.throws(() => parseInput('2--1'), /Two operators/)
  assert.throws(() => parseInput('(1+2'), /not balanced/)
  assert.throws(() => parseInput('1+2)'), /no matching/)
  assert.throws(() => parseInput('   '), /Enter an expression/)
  assert.throws(() => parseInput('1+'), /end with a number/)
  assert.throws(() => parseInput('1'.repeat(VISUAL_LIMIT + 1)), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['347', '1 - (2 + 3)', '28-(6+(14-9))+(12-(7-3))']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.result, run.result)
    assert.equal(run.result, oracle(text))
  }
})

test('frame snapshots are independent: stack copies never change after the frame is recorded', () => {
  const run = buildTrace(parseInput('(1+(2-(3+4)))-(5)'))
  const depthSeen = run.frames.map(frame => frame.stack.length)
  assert.ok(Math.max(...depthSeen) >= 3, 'nested parentheses should push several saved entries')
  assert.equal(run.frames.at(-1).stack.length, 0, 'the stack is empty when the expression is complete')
  const first = run.frames[0]
  assert.deepEqual(first.stack, [])
  assert.equal(first.result, 0)
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('(1+2)-3')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and generated inputs', () => {
  const inputs = ['1 + 1', ' 2-1 + 2 ', '(1+(4+5+2)-3)+(6+8)', '-(8-13)+4', ' 0 - ( 9 - 9 ) ', '19-(8-(6-2))', '347']
  for (let n = 0; n < 60; n++) {
    const text = genExpr(3, true)
    if (text.length <= VISUAL_LIMIT) inputs.push(text)
  }
  const script = `${python}\nimport json,sys\nprint(json.dumps([calculate(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((text, index) => assert.equal(results[index], oracle(text), `expression ${text}`))
})
