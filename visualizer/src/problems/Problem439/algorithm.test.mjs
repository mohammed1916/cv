import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: a left-to-right recursive reading of the grammar (condition ? a : b).
function oracle(expression) {
  const read = index => {
    if (expression[index + 1] !== '?') return [expression[index], index + 1]
    const condition = expression[index]
    const [a, afterA] = read(index + 2)
    const [b, afterB] = read(afterA + 1)
    return [condition === 'T' ? a : b, afterB]
  }
  return read(0)[0]
}

const CASES = [
  'F?T?4:7:T?F?8:3:9',
  'T?6:2',
  'F?8:5',
  'F?1:F?2:T?7:4',
  'T',
  '7',
  'T?F?1:2:3',
  'F?T?1:2:F?3:4',
  'T?T?T?1:2:3:4',
]

// Deterministic random well-formed expressions: each condition is T or F, each value a digit or T/F.
function randomExpressions(count) {
  let seed = 5
  const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648)
  const build = depth => {
    if (depth === 0 || next() % 3 === 0) return String(next() % 10)
    return `${next() % 2 ? 'T' : 'F'}?${build(depth - 1)}:${build(depth - 1)}`
  }
  return Array.from({ length: count }, () => build(1 + (next() % 3)))
}

test('right-to-left stack result matches the left-to-right oracle', () => {
  for (const expression of [...CASES, ...randomExpressions(200)]) {
    const run = buildTrace(parseInput(expression))
    assert.equal(run.result, oracle(expression), expression)
  }
})

test('rejects characters outside the grammar and malformed expressions', () => {
  assert.throws(() => parseInput('T?1'), /well-formed/)
  assert.throws(() => parseInput('X?1:2'), /Use only/)
  assert.throws(() => parseInput('T?1:2:'), /well-formed/)
})

test('frames name known phases and existing pseudocode lines, and end with the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const expression of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(expression)))
    assert.equal(run.frames.at(-1).phase, 'complete')
    assert.equal(run.result, oracle(expression))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput(CASES[0])).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const expressions = [...CASES, ...randomExpressions(60)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([parse_ternary(e) for e in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(expressions)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  expressions.forEach((expression, index) => assert.equal(results[index], oracle(expression), expression))
})
