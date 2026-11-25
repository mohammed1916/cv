import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: every permutation of the letters, keeping the palindromes, de-duplicated and sorted.
function oracle(s) {
  const permute = (letters) => {
    if (letters.length <= 1) return [letters.join('')]
    const out = []
    letters.forEach((letter, index) => {
      const rest = [...letters.slice(0, index), ...letters.slice(index + 1)]
      for (const tail of permute(rest)) out.push(letter + tail)
    })
    return out
  }
  const words = [...new Set(permute([...s]))]
  return words.filter(word => word === [...word].reverse().join('')).sort()
}

test('backtracking output equals the brute-force palindrome set', () => {
  const words = ['', 'q', 'aa', 'ab', 'aab', 'aabb', 'aaa', 'aabbc', 'aabbcc', 'aabbcd', 'zzzzzz', 'abcba', 'aabbccd', 'aaabbb', 'abcdabcd']
  for (const word of words) {
    const run = buildTrace(parseInput(word))
    assert.deepEqual([...run.result].sort(), oracle(word), `s=${word}`)
  }
})

test('visual limit and quoting are handled in parseInput', () => {
  assert.equal(parseInput('"aabb"'), 'aabb')
  assert.throws(() => parseInput('a'.repeat(10)), /at most 9/)
})

test('frames name known phases and existing pseudocode lines, and each snapshot is independent', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const word of ['aabbccd', 'zzzzzz', 'aabbcd', 'q']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(word))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.deepEqual(last.result, run.result)
    run.frames.forEach((frame, index) => assert.ok(frame.result.length <= run.result.length, `frame ${index}`))
  }
})

test('every pseudocode line used in a frame has a Python line in the map', () => {
  const used = new Set(buildTrace('aabbccd').frames.map(frame => frame.activeLine))
  for (const line of used) assert.ok(pythonLineMap[line], `missing map for line ${line}`)
})

test('Python solution agrees with the oracle', () => {
  const inputs = ['', 'q', 'aa', 'ab', 'aabb', 'aabbc', 'aabbcd', 'zzzzzz', 'aabbccd', 'abcba', 'aaabbb']
  const script = `${python}\nimport json,sys\nprint(json.dumps({s: sorted(generate_palindromes(s)) for s in json.loads(sys.argv[1])}))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 unavailable
    throw error
  }
  const results = JSON.parse(out)
  for (const word of inputs) assert.deepEqual(results[word], oracle(word), `s=${word}`)
})
