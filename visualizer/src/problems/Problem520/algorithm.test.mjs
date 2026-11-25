import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: regular expressions for the three allowed shapes.
const oracle = word => /^[A-Z]+$/.test(word) || /^[a-z]+$/.test(word) || /^[A-Z][a-z]+$/.test(word)

function allWords(maxLength) {
  const alphabet = ['a', 'A', 'b', 'B']
  let words = ['']
  const out = []
  for (let length = 1; length <= maxLength; length++) {
    words = words.flatMap(prefix => alphabet.map(letter => prefix + letter))
    out.push(...words.filter(word => word.length === length))
  }
  return out
}

test('every mixed-case word up to four letters matches the regular-expression oracle', () => {
  for (const word of allWords(4)) {
    assert.equal(buildTrace(parseInput(word)).result, oracle(word), `word=${word}`)
  }
})

test('representative words produce valid workspace runs', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const word of ['USA', 'leetcode', 'Google', 'FlaG', 'Q', 'q']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(parseInput(word)))
    assert.equal(run.frames.at(-1).result, oracle(word), `word=${word}`)
  }
})

test('frames are independent snapshots', () => {
  const run = buildTrace('FlaG')
  assert.equal(run.frames[0].checks.allUpper, null)
  assert.equal(run.frames.at(-1).result, false)
  assert.equal(run.frames[0].checks.allUpper, null)
})

test('rejects non-letters and out-of-range lengths', () => {
  assert.throws(() => parseInput('ab1'), /English letters/)
  assert.throws(() => parseInput(''), /between 1 and 100/)
  assert.throws(() => parseInput('a'.repeat(101)), /between 1 and 100/)
})

test('Python solution agrees with the oracle', () => {
  const words = allWords(3)
  const script = `${python}\nimport json,sys\nprint(json.dumps({w: detect_capital_use(w) for w in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(words)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return
    throw error
  }
  const results = JSON.parse(out)
  for (const word of words) assert.equal(results[word], oracle(word), `word=${word}`)
})
