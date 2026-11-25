import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { parseInput, buildTrace, phases, code, python, pythonLineMap } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: cut every candidate window into k pieces of the word length and
// compare the sorted pieces with the sorted words. No counting table, no early exits.
function oracle(s, words) {
  const wlen = words[0].length
  const total = wlen * words.length
  const expected = [...words].sort().join('|')
  const found = []
  for (let i = 0; i + total <= s.length; i++) {
    const pieces = []
    for (let j = 0; j < words.length; j++) pieces.push(s.slice(i + j * wlen, i + (j + 1) * wlen))
    if (pieces.sort().join('|') === expected) found.push(i)
  }
  return found
}

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
const input = (s, words) => JSON.stringify({ s, words })

const CASES = [
  ['barfoothefoobarman', ['foo', 'bar']],
  ['wordgoodgoodgoodbestword', ['word', 'good', 'best', 'word']],
  ['barfoofoobarthefoobarman', ['bar', 'foo', 'the']],
  ['redbluredredbluredblu', ['red', 'blu', 'red']],
  ['sunmoosunmoo', ['sun', 'moo']],
  ['catdogcatcatdog', ['cat', 'cat', 'dog']],
  ['redredred', ['red', 'sun']],
  ['aaaaaa', ['aa', 'aa', 'aa']],
  ['abababab', ['ab', 'ba']],
  ['xyz', ['xyzw']],
  ['a', ['a']],
  ['constructorconstructor', ['constructor', 'constructor']],
  ['__proto____proto__', ['__proto__', '__proto__']],
]

test('every preset-style case matches the sorted-piece oracle and the trace reports it', () => {
  for (const [s, words] of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input(s, words))))
    assert.deepEqual(run.result, oracle(s, words), `${s} ${JSON.stringify(words)}`)
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
  }
})

test('exhaustive small strings over a two-letter alphabet match the oracle', () => {
  const wordSets = [['a', 'b'], ['ab', 'ba'], ['a', 'a'], ['ab', 'ab', 'ba']]
  for (const words of wordSets) {
    for (let length = 1; length <= 8; length++) {
      for (let bits = 0; bits < 2 ** length; bits++) {
        let s = ''
        for (let k = 0; k < length; k++) s += (bits >> k) & 1 ? 'b' : 'a'
        const run = buildTrace(parseInput(input(s, words)))
        assert.deepEqual(run.result, oracle(s, words), `${s} ${JSON.stringify(words)}`)
      }
    }
  }
})

test('frames never reference a later result and every phase is known', () => {
  const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(input('barfoothefoobarman', ['foo', 'bar']))))
  run.frames.forEach(frame => assert.ok(frame.result.length <= run.result.length))
  assert.deepEqual(run.frames[0].result, [])
})

test('rejects empty or mismatched words and enforces the official shape', () => {
  assert.throws(() => parseInput(input('abc', [])), /non-empty array/)
  assert.throws(() => parseInput(input('', ['a'])), /s must/)
  assert.throws(() => parseInput(input('abc', ['ab', 'c'])), /same length/)
  assert.throws(() => parseInput(input('abc', [''])), /non-empty string/)
  assert.throws(() => parseInput('[1]'), /object/)
})

test('rejects inputs beyond the visual limits with a labelled message', () => {
  assert.throws(() => parseInput(input('a'.repeat(61), ['a'])), /Visual limit/)
  assert.throws(() => parseInput(input('a', Array(9).fill('a'))), /Visual limit/)
})

test('Python solution agrees with the oracle on the same cases', () => {
  const probe = 'import json,sys\np=json.load(sys.stdin)\nexec(p["source"])\nprint(json.dumps([findSubstring(s, w) for s, w in p["cases"]]))'
  const result = spawnSync(process.env.PYTHON || 'python3', ['-c', probe], {
    input: JSON.stringify({ source: python, cases: CASES }), encoding: 'utf8',
  })
  if (result.error?.code === 'ENOENT') return // python3 is unavailable on this machine
  assert.equal(result.status, 0, result.stderr || result.error?.message)
  assert.deepEqual(JSON.parse(result.stdout), CASES.map(([s, words]) => oracle(s, words)))
})
