import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

const VOWEL_LETTERS = 'aeiouAEIOU'

// Independent oracle: collect vowel positions, reverse the vowel letters, write them back.
function oracle(s) {
  const chars = [...s]
  const positions = []
  for (let i = 0; i < chars.length; i++) if (VOWEL_LETTERS.includes(chars[i])) positions.push(i)
  const letters = positions.map(i => chars[i]).reverse()
  positions.forEach((pos, k) => { chars[pos] = letters[k] })
  return chars.join('')
}

test('representative strings match the vowel-list oracle', () => {
  const inputs = ['a', 'q', 'ab', 'hello', 'leetcode', 'aA', 'rhythms', 'aEiOuUoIeA', 'An unusual OCEAN breeze', 'x y z', 'IceCreAm']
  for (const s of inputs) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${s}`)
  }
})

test('exhaustive short strings over a mixed alphabet match the oracle', () => {
  const alphabet = ['a', 'E', 'b', 'Z', ' ']
  const strings = ['']
  for (let len = 1; len <= 4; len++) {
    const current = strings.filter(t => t.length === len - 1)
    for (const prefix of current) for (const ch of alphabet) strings.push(prefix + ch)
  }
  for (const s of strings.filter(t => t.length > 0)) {
    assert.equal(buildTrace(parseInput(s)).result, oracle(s), `s=${JSON.stringify(s)}`)
  }
})

test('rejects empty, non-ASCII and over-visual-limit input', () => {
  assert.throws(() => parseInput(''), /non-empty/)
  assert.throws(() => parseInput('café'), /printable ASCII/)
  assert.throws(() => parseInput('a'.repeat(61)), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines; snapshots are independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['q', 'aEiOuUoIeA', 'leetcode']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(s)))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).chars.join(''), run.result)
    assert.equal(run.frames[0].chars.join(''), s)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(parseInput('leetcode')).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = ['q', 'rhythms', 'aEiOuUoIeA', 'An unusual OCEAN breeze', 'leetcode', 'IceCreAm']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: reverse_vowels(s) for s in json.loads(sys.argv[1])}))`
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
