import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every subsequence of s (small inputs only), keep those that use each
// distinct letter exactly once, and return the lexicographically smallest.
function oracle(s) {
  const distinct = new Set(s).size
  let best = null
  for (let mask = 1; mask < (1 << s.length); mask += 1) {
    let candidate = ''
    for (let i = 0; i < s.length; i += 1) if (mask & (1 << i)) candidate += s[i]
    if (new Set(candidate).size !== candidate.length || candidate.length !== distinct) continue
    if (best === null || candidate < best) best = candidate
  }
  return best
}

function seeded(seed) {
  let state = seed
  return () => { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff }
}

test('hand-picked strings match the subsequence oracle', () => {
  for (const s of ['bcabc', 'cbacdcbc', 'dbacdbcabed', 'planet', 'qqqqqq', 'edcbaedcba', 'z', 'abcd', 'dcba']) {
    assert.equal(buildTrace(parseInput(JSON.stringify({ s }))).result, oracle(s), s)
  }
})

test('random short strings match the subsequence oracle', () => {
  const random = seeded(316)
  const alphabet = 'abcdefg'
  for (let trial = 0; trial < 300; trial += 1) {
    const length = 1 + Math.floor(random() * 11)
    let s = ''
    for (let i = 0; i < length; i += 1) s += alphabet[Math.floor(random() * alphabet.length)]
    assert.equal(buildTrace({ s }).result, oracle(s), s)
  }
})

test('rejects invalid input and official-constraint violations', () => {
  assert.throws(() => parseInput('"abc"'), /lowercase letters/)
  assert.throws(() => parseInput('{"s": "AB"}'), /lowercase letters/)
  assert.throws(() => parseInput('{"s": ""}'), /lowercase letters/)
  assert.throws(() => parseInput(JSON.stringify({ s: 'a'.repeat(10001) })), /between 1 and 10000/)
})

test('frames use known phases, valid pseudocode lines, and end with the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  const run = assertWorkspaceRun(algorithm, buildTrace({ s: 'dbacdbcabed' }))
  assert.equal(run.frames.at(-1).phase, 'done')
  assert.equal(run.frames.at(-1).stack.join(''), run.result)
})

test('every pseudocode line used by a frame maps to a Python line that exists', () => {
  const pythonLines = python.split('\n').length
  const used = new Set(buildTrace({ s: 'cbacdcbc' }).frames.map(frame => frame.activeLine))
  for (const line of used) {
    assert.ok(pythonLineMap[line], `missing map for line ${line}`)
    assert.ok(pythonLineMap[line] <= pythonLines, `line ${line} maps past the Python source`)
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = ['bcabc', 'cbacdcbc', 'dbacdbcabed', 'planet', 'qqqqqq', 'edcbaedcba', 'z']
  const script = `${python}\nimport json,sys\nprint(json.dumps([remove_duplicate_letters(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((s, index) => assert.equal(results[index], oracle(s), s))
})
