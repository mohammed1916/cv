import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: enumerate every arrangement in lexicographic order by always trying the smallest unused digit first.
function oracleList(n) {
  const out = []
  const used = Array(n + 1).fill(false)
  const current = []
  const visit = () => {
    if (current.length === n) {
      out.push(current.join(''))
      return
    }
    for (let digit = 1; digit <= n; digit++) {
      if (used[digit]) continue
      used[digit] = true
      current.push(digit)
      visit()
      current.pop()
      used[digit] = false
    }
  }
  visit()
  return out
}

const ORACLE = new Map()
function oracle(n, k) {
  if (!ORACLE.has(n)) ORACLE.set(n, oracleList(n))
  return ORACLE.get(n)[k - 1]
}

test('every rank for n up to 6 matches the lexicographic enumeration', () => {
  for (let n = 1; n <= 6; n++) {
    const total = oracleList(n).length
    for (let k = 1; k <= total; k++) {
      const run = buildTrace(parseInput(JSON.stringify({ n, k })))
      assert.equal(run.result, oracle(n, k), `n=${n} k=${k}`)
    }
  }
})

test('sampled ranks for n = 7, 8 and 9 match the enumeration, including both ends', () => {
  for (const n of [7, 8, 9]) {
    const total = oracleList(n).length
    const ranks = new Set([1, 2, 3, total, total - 1, Math.ceil(total / 2), 437, 1000, 4321].filter(k => k >= 1 && k <= total))
    for (const k of ranks) {
      const run = buildTrace(parseInput(JSON.stringify({ n, k })))
      assert.equal(run.result, oracle(n, k), `n=${n} k=${k}`)
    }
  }
})

test('rejects inputs outside the official constraints and malformed JSON', () => {
  assert.throws(() => parseInput('not json'), /JSON object/)
  assert.throws(() => parseInput('{"n":0,"k":1}'), /n must be/)
  assert.throws(() => parseInput('{"n":10,"k":1}'), /n must be/)
  assert.throws(() => parseInput('{"n":3,"k":0}'), /k must be/)
  assert.throws(() => parseInput('{"n":3,"k":7}'), /k must be an integer from 1 to 6/)
})

test('traces are valid workspace runs and every frame is an independent snapshot', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const input of [{ n: 1, k: 1 }, { n: 3, k: 4 }, { n: 6, k: 437 }]) {
    const run = assertWorkspaceRun(algorithm, buildTrace(input))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).activeLine, 12)
    run.frames.forEach((frame, index) => {
      assert.ok(frame.result.length <= input.n, `frame ${index} has too many digits`)
      // The chosen digit is appended before it leaves the pool, so only the 'select' frame holds it twice.
      const expected = frame.phase === 'select' ? input.n + 1 : input.n
      assert.equal(frame.pool.length + frame.result.length, expected, `frame ${index} digit count`)
    })
    // The first frame never shows answer digits, even though the final frame does.
    assert.equal(run.frames[0].result.length, 0)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace({ n: 4, k: 9 }).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const cases = [[1, 1], [2, 2], [3, 4], [5, 1], [5, 120], [6, 437], [7, 2024], [8, 40320], [9, 362880]]
  const script = `${python}\nimport json,sys\nprint(json.dumps([get_permutation(n, k) for n, k in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(cases)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const answers = JSON.parse(out)
  cases.forEach(([n, k], index) => assert.equal(answers[index], oracle(n, k), `n=${n} k=${k}`))
})
