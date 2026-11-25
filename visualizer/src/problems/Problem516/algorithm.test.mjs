import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: the longest palindromic subsequence of s equals the longest common
// subsequence of s and its reverse. This is a different formulation from the interval DP.
function oracle(s) {
  const t = [...s].reverse().join('')
  const m = s.length
  const prev = Array(m + 1).fill(0)
  for (let a = 1; a <= m; a++) {
    const cur = Array(m + 1).fill(0)
    for (let b = 1; b <= m; b++) {
      cur[b] = s[a - 1] === t[b - 1] ? prev[b - 1] + 1 : Math.max(prev[b], cur[b - 1])
    }
    prev.splice(0, m + 1, ...cur)
  }
  return prev[m]
}

test('every string over {a,b,c} up to length four matches the LCS-of-reverse oracle', () => {
  const strings = ['']
  for (let length = 1; length <= 4; length++) {
    for (const prefix of strings.filter(s => s.length === length - 1)) {
      for (const letter of ['a', 'b', 'c']) strings.push(prefix + letter)
    }
  }
  for (const s of strings.filter(s => s.length > 0)) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('authored presets match the oracle', () => {
  for (const s of ['noonxabbay', 'rotator', 'deffed', 'zzzzz', 'qwerty', 'v', 'bbbab']) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('rejects empty input, non-letters, and strings beyond the visual limit', () => {
  assert.throws(() => parseInput(''), /at least one/)
  assert.throws(() => parseInput('ab1'), /lowercase/)
  assert.throws(() => parseInput('A'), /lowercase/)
  assert.throws(() => parseInput('a'.repeat(25)), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; the final frame holds the answer', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['v', 'bbbab', 'noonxabbay']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.dp[0][s.length - 1], run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('noonxabbay')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle on representative inputs', () => {
  const inputs = ['v', 'bbbab', 'noonxabbay', 'rotator', 'deffed', 'zzzzz', 'qwerty', 'abcbaxyzzyx', 'abacdfgdcaba']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: longest_palindrome_subseq(s) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  const results = JSON.parse(out)
  for (const s of inputs) assert.equal(results[s], oracle(s), `s=${s}`)
})
