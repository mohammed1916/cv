import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every arrangement of the letters and check whether any is a palindrome.
function oracle(s) {
  const permute = (letters) => {
    if (letters.length <= 1) return [letters]
    const out = []
    letters.forEach((letter, index) => {
      const rest = [...letters.slice(0, index), ...letters.slice(index + 1)]
      for (const tail of permute(rest)) out.push([letter, ...tail])
    })
    return out
  }
  return permute([...s]).some(word => word.join('') === [...word].reverse().join(''))
}

test('one-pass odd-set answer matches brute-force arrangement search', () => {
  const words = ['', 'a', 'ab', 'aa', 'aab', 'aabb', 'aabbc', 'abc', 'aabbcd', 'mmnnooppq', 'xxyyzz', 'abab', 'abcba', 'abcde', 'aaaa', 'zzzzzz']
  for (const word of words) {
    assert.equal(buildTrace(parseInput(word)).result, oracle(word), `s=${word}`)
  }
})

test('visual limit and quoting are handled in parseInput', () => {
  assert.equal(parseInput('"aabb"'), 'aabb')
  assert.throws(() => parseInput('a'.repeat(61)), /at most 60/)
})

test('frames name known phases and existing pseudocode lines, and end with the verdict', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const word of ['', 'q', 'mmnnooppq', 'aabbcd']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(word))
    assert.equal(run.frames.at(-1).phase, 'done')
    assert.equal(run.frames.at(-1).result, run.result)
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('aabbcd').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = ['', 'a', 'ab', 'aa', 'aabb', 'aabbc', 'abc', 'abcba', 'abcde', 'mmnnooppq', 'zzzzzz', 'aabbcd']
  const script = `${python}\nimport json,sys\nprint(json.dumps([can_permute_palindrome(s) for s in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  inputs.forEach((word, index) => assert.equal(results[index], oracle(word), `s=${word}`))
})
