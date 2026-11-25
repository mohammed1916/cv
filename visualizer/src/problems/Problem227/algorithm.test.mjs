import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases, VISUAL_LIMIT } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: recursive descent with the usual precedence (term = factor (* | / factor)*,
// expr = term (+ | - term)*). BigInt division truncates toward zero, as the problem requires.
function oracle(text) {
  const t = text.replace(/\s+/g, '')
  let i = 0
  const factor = () => {
    let n = 0
    while (i < t.length && t[i] >= '0' && t[i] <= '9') n = n * 10 + Number(t[i++])
    return BigInt(n)
  }
  const term = () => {
    let value = factor()
    while (t[i] === '*' || t[i] === '/') {
      const op = t[i++]
      const right = factor()
      value = op === '*' ? value * right : value / right
    }
    return value
  }
  const expr = () => {
    let value = term()
    while (t[i] === '+' || t[i] === '-') {
      const op = t[i++]
      const right = term()
      value = op === '+' ? value + right : value - right
    }
    return value
  }
  return Number(expr())
}

// Deterministic random valid expressions with small numbers (so the oracle and the solver stay exact).
let seed = 777
const rand = n => {
  seed = (seed * 1103515245 + 12345) % 2147483648
  return seed % n
}
function randomExpression() {
  const count = 1 + rand(7)
  let text = String(rand(100))
  for (let k = 1; k < count; k++) {
    const op = '+-*/'[rand(4)]
    const number = op === '/' ? 1 + rand(99) : rand(100)
    text += (rand(2) ? ' ' : '') + op + (rand(2) ? ' ' : '') + number
  }
  return text
}

test('hand-checked expressions match the oracle and the solver', () => {
  const cases = [
    ['3+2*2', 7],
    [' 3/2 ', 1],
    [' 3+5 / 2 ', 5],
    ['42-17/3+6*4-9/2', 42 - 5 + 24 - 4],
    ['12+7+23+8', 50],
    ['19-4*6', -5],
    ['29/6', 4],
    ['281', 281],
    ['14-3/2', 13],
    ['1-2-3*4', -13],
  ]
  for (const [text, expected] of cases) {
    assert.equal(buildTrace(parseInput(text)).result, expected, text)
    assert.equal(oracle(text), expected, `oracle ${text}`)
  }
})

test('negative intermediate quotients truncate toward zero', () => {
  // 7-8/3: 8/3 = 2 (not floored), so the result is 5. Negative operands are handled by the subtraction term.
  assert.equal(buildTrace(parseInput('0-7/2')).result, -3)
  assert.equal(buildTrace(parseInput('7-8/3')).result, 5)
  assert.equal(oracle('0-7/2'), -3)
})

test('random valid expressions match the recursive-descent oracle', () => {
  let checked = 0
  for (let trial = 0; trial < 400; trial++) {
    const text = randomExpression()
    if (text.length > VISUAL_LIMIT) continue
    assert.equal(buildTrace(parseInput(text)).result, oracle(text), text)
    checked++
  }
  assert.ok(checked > 300, `only ${checked} expressions were checked`)
})

test('rejects parentheses, bad characters, doubled operators, bad edges and out-of-range numbers', () => {
  assert.throws(() => parseInput('(1+2)*3'), /only digits/)
  assert.throws(() => parseInput('1 % 2'), /only digits/)
  assert.throws(() => parseInput('1 + * 2'), /Two operators/)
  assert.throws(() => parseInput('-1+2'), /start and end with a number/)
  assert.throws(() => parseInput('1+'), /start and end with a number/)
  assert.throws(() => parseInput('   '), /Enter an expression/)
  assert.throws(() => parseInput('2147483648+1'), /32 bits/)
  assert.throws(() => parseInput('1'.repeat(VISUAL_LIMIT + 1)), /Visual limit/)
})

test('division by zero is reported by the trace, not silently skipped', () => {
  assert.throws(() => buildTrace(parseInput('5/0')), /Division by zero/)
  assert.throws(() => buildTrace(parseInput('5 + 2 / 0 * 3')), /Division by zero/)
})

test('frames name known phases and existing pseudocode lines, and the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const text of ['3+2*2', '42-17/3+6*4-9/2', '281']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(text)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.stack.reduce((a, b) => a + b, 0), run.result)
    assert.equal(run.result, oracle(text))
  }
})

test('frame snapshots are independent: an earlier stack never shows later pushes', () => {
  const run = buildTrace(parseInput('1+2*3-4'))
  const lengths = run.frames.map(frame => frame.stack.length)
  assert.deepEqual(lengths.slice(0, 2), [0, 0])
  // 1, then 2 is pushed and 2*3 replaces it, then -4 is pushed: the stack peaks at three terms.
  assert.equal(Math.max(...lengths), 3)
  assert.deepEqual(run.frames[0].stack, [])
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('8/3*2+1-5')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative and random expressions', () => {
  const inputs = ['3+2*2', ' 3/2 ', ' 3+5 / 2 ', '42-17/3+6*4-9/2', '12+7+23+8', '19-4*6', '29/6', '281', '0-7/2', '7-8/3', '1-2-3*4']
  for (let trial = 0; trial < 80; trial++) inputs.push(randomExpression())
  const script = `${python}\nimport json, sys\nprint(json.dumps([calculate(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((text, index) => assert.equal(results[index], oracle(text), text))
})
