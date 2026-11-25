import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every prefix length from longest to shortest and test for a palindrome.
function oracle(s) {
  const isPalindrome = text => text === [...text].reverse().join('')
  for (let p = s.length; p >= 0; p--) {
    if (isPalindrome(s.slice(0, p))) return [...s.slice(p)].reverse().join('') + s
  }
  return s
}

const SAMPLES = ['', 'a', 'ab', 'aba', 'aacecaaa', 'abcd', 'zzzzzz', 'rotatorpine', 'garden', 'deffed', 'abcabcabc']

test('every sample matches the brute-force oracle', () => {
  for (const s of SAMPLES) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('exhaustive small strings over a two-letter alphabet match the oracle', () => {
  for (let length = 0; length <= 7; length++) {
    for (let mask = 0; mask < 1 << length; mask++) {
      let s = ''
      for (let bit = 0; bit < length; bit++) s += (mask >> bit) & 1 ? 'b' : 'a'
      assert.equal(buildTrace(s).result, oracle(s), `s=${s}`)
    }
  }
})

test('parseInput enforces the official alphabet and the visual limit separately', () => {
  assert.throws(() => parseInput('Ab'), /lowercase/)
  assert.throws(() => parseInput('a#b'), /lowercase/)
  assert.throws(() => parseInput('a'.repeat(25)), /Visual limit/)
  assert.equal(parseInput('"aba"'), 'aba')
})

test('frames name known phases and existing pseudocode lines; the last frame holds the result', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of SAMPLES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('abcba').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([shortest_palindrome(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(SAMPLES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), SAMPLES.map(oracle))
})
