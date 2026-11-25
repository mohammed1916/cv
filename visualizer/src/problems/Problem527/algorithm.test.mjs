import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, abbreviate, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle for the procedural rule: each round, every word that shares its
// abbreviation with another word lengthens its prefix by one; repeat until nothing clashes.
// It is written per word (not via grouping) so it does not reuse the trace's grouping logic.
function oracle(words) {
  const shortForm = (word, k) => {
    const middle = word.length - k - 1
    const candidate = word.slice(0, k) + String(middle) + word.at(-1)
    return middle > 0 && candidate.length < word.length ? candidate : word
  }
  const prefix = words.map(() => 1)
  for (;;) {
    const values = words.map((word, i) => shortForm(word, prefix[i]))
    const clashing = words.map((_, i) => i).filter(i => values.some((value, j) => j !== i && value === values[i]))
    if (clashing.length === 0) return values
    clashing.forEach(i => { prefix[i] += 1 })
  }
}

const CASES = [
  ['like', 'god'],
  ['internal', 'interval', 'internet', 'intense'],
  ['abc', 'abd', 'abcd'],
  ['oak', 'ox', 'at', 'a'],
  ['pine', 'cedar', 'forest', 'lantern'],
  ['lime', 'line', 'lone', 'zone'],
  ['abcd', 'abxd', 'abyd'],
]

test('greedy result matches the brute-force prefix oracle on representative sets', () => {
  for (const words of CASES) {
    const run = buildTrace(words)
    assert.deepEqual(run.result, oracle(words), `words=${JSON.stringify(words)}`)
  }
})

test('abbreviate keeps a word whole when the abbreviation would not be shorter', () => {
  assert.equal(abbreviate('ab', 1), 'ab')
  assert.equal(abbreviate('abc', 1), 'abc')
  assert.equal(abbreviate('like', 1), 'l2e')
  assert.equal(abbreviate('internationalization', 1), 'i18n')
})

test('rejects invalid words, duplicates, and inputs above the visual limit', () => {
  assert.throws(() => parseInput('[]'), /non-empty/)
  assert.throws(() => parseInput('["Like"]'), /lowercase/)
  assert.throws(() => parseInput('["a","a"]'), /distinct/)
  assert.throws(() => parseInput('["a","b","c","d","e","f","g","h","i"]'), /Visual limit/)
})

test('frames name known phases and existing pseudocode lines, and finish with unique results', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const words of CASES) {
    const run = assertWorkspaceRun(algorithm, buildTrace(words))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(new Set(run.result).size, words.length)
  }
})

test('every pseudocode line used by a frame has a Python line in the map', () => {
  const used = new Set(buildTrace(CASES[1]).frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const script = `${python}\nimport json,sys\nprint(json.dumps([word_abbreviation(x) for x in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(CASES)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), CASES.map(oracle))
})
