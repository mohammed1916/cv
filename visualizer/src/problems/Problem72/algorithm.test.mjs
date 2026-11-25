import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: top-down recursion over suffix positions with memoisation (not the table order).
function oracle(a, b) {
  const memo = new Map()
  const go = (i, j) => {
    const key = i * 1000 + j
    if (memo.has(key)) return memo.get(key)
    let value
    if (i === a.length) value = b.length - j
    else if (j === b.length) value = a.length - i
    else if (a[i] === b[j]) value = go(i + 1, j + 1)
    else value = 1 + Math.min(go(i + 1, j), go(i, j + 1), go(i + 1, j + 1))
    memo.set(key, value)
    return value
  }
  return go(0, 0)
}

const PAIRS = [
  ['stonework', 'stormward'], ['', 'meadow'], ['harbor', ''], ['lantern', 'lantern'], ['lake', 'late'],
  ['', ''], ['a', 'b'], ['intention', 'execution'], ['abc', 'yabd'], ['horse', 'ros'], ['aaaa', 'a'],
]

test('sample word pairs match the suffix-recursion oracle', () => {
  for (const [w1, w2] of PAIRS) {
    assert.equal(buildTrace(parseInput(`${w1}\n${w2}`)).result, oracle(w1, w2), `${w1}|${w2}`)
  }
})

test('deterministic random small words match the oracle', () => {
  let seed = 11
  const next = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff)
  const word = () => Array.from({ length: next() % 7 }, () => 'abc'[next() % 3]).join('')
  for (let trial = 0; trial < 300; trial++) {
    const w1 = word()
    const w2 = word()
    assert.equal(buildTrace(parseInput(`${w1}\n${w2}`)).result, oracle(w1, w2), `${w1}|${w2}`)
  }
})

test('rejects wrong line counts, uppercase letters and oversize words', () => {
  assert.throws(() => parseInput('abc'), /first line/)
  assert.throws(() => parseInput('a\nb\nc'), /first line/)
  assert.throws(() => parseInput('Abc\nd'), /lowercase/)
  assert.throws(() => parseInput(`${'a'.repeat(501)}\nb`), /at most 500/)
})

test('frames use known phases and valid lines, and the final frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const [w1, w2] of PAIRS) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(`${w1}\n${w2}`)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.table[w1.length][w2.length], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line', () => {
  const used = new Set(buildTrace(parseInput('ab\nba')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([min_distance(a, b) for a, b in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(PAIRS)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  PAIRS.forEach(([a, b], index) => assert.equal(results[index], oracle(a, b), `${a}|${b}`))
})
