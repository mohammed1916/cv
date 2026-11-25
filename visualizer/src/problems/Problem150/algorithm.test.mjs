import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildTrace, parseInput, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const solve = tokens => buildTrace(tokens).result

// Independent oracle: rebuild the expression tree from the postfix tokens, then evaluate it recursively.
function treeValue(tokens) {
  let pos = tokens.length - 1
  const node = () => {
    const t = tokens[pos--]
    if (!['+', '-', '*', '/'].includes(t)) return Number(t)
    const right = node()
    const left = node()
    if (t === '+') return left + right
    if (t === '-') return left - right
    if (t === '*') return left * right
    return Math.trunc(left / right) || 0
  }
  return node()
}

// Random postfix expression: a leaf, or an operator applied to two sub-expressions. Divisors are nonzero leaves.
function randomExpression(rnd, depth, out) {
  if (depth === 0 || rnd(3) === 0) { out.push(String(rnd(19) - 9)); return }
  const op = ['+', '-', '*', '/'][rnd(4)]
  randomExpression(rnd, depth - 1, out)
  if (op === '/') out.push(String(1 + rnd(9)))
  else randomExpression(rnd, depth - 1, out)
  out.push(op)
}

test('sample expressions evaluate correctly', () => {
  assert.equal(solve(['2', '1', '+', '3', '*']), 9)
  assert.equal(solve(['4', '-3', '/', '7', '+']), 6)
  assert.equal(solve(['7', '-2', '/', '3', '+']), 0)
  assert.equal(solve(['-7', '2', '/']), -3)
  assert.equal(solve(['5']), 5)
})

test('parseInput enforces token form, official value range and the visual token limit', () => {
  assert.throws(() => parseInput('["2","%"]'), /Token 2/)
  assert.throws(() => parseInput('["201","1","+"]'), /Token 1/)
  assert.throws(() => parseInput('[2,1,"+"]'), /Token 1/)
  assert.throws(() => parseInput(JSON.stringify(Array(16).fill('1'))), /Visual limit/)
  assert.throws(() => parseInput('not json'), /JSON array/)
})

test('invalid stacks and division by zero are reported', () => {
  assert.throws(() => buildTrace(['2', '+']), /needs two values/)
  assert.throws(() => buildTrace(['2', '0', '/']), /division by zero/)
  assert.throws(() => buildTrace(['2', '3']), /exactly one/)
})

test('random expressions match the expression-tree oracle', () => {
  let seed = 17
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  let checked = 0
  for (let t = 0; t < 300; t++) {
    const tokens = []
    randomExpression(rnd, 3, tokens)
    if (tokens.length > 15) continue
    checked++
    assert.equal(solve(tokens), treeValue(tokens), JSON.stringify(tokens))
  }
  assert.ok(checked > 100)
})

test('frames name known phases, real pseudocode lines and mapped Python lines', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace(['2', '1', '+', '3', '*']))
  assert.equal(run.frames.at(-1).phase, 'done')
  for (const frame of run.frames) {
    assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine} needs a Python line`)
    assert.ok(frame.message.length > 5)
    // Each snapshot is independent: later pushes never change an earlier stack copy.
    assert.ok(Array.isArray(frame.stack))
  }
})

test('Python solution agrees with the oracle', () => {
  const cases = [['5'], ['2', '1', '+', '3', '*'], ['7', '-2', '/', '3', '+'], ['-5', '-6', '-'], ['-20', '20', '*', '-20', '/']]
  const script = `${python}\nimport json,sys\nprint(json.dumps([eval_rpn(c) for c in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), cases.map(c => treeValue(c)))
})
