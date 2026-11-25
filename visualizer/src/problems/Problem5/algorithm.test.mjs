import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { parseInput, buildTrace, code, python, pythonLineMap, phases } from './algorithm.js'
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm.js'

// Independent oracle: try every substring, keep the longest palindrome, earliest start on ties.
function oracle(s) {
  let best = s.slice(0, 1)
  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const sub = s.slice(i, j + 1)
      if (sub === [...sub].reverse().join('') && sub.length > best.length) best = sub
    }
  }
  return best
}

function* samples(seed, count) {
  let state = seed
  const alphabet = 'abAB01'
  for (let k = 0; k < count; k++) {
    state = (state * 1103515245 + 12345) % 2147483648
    const length = 1 + (state % 14)
    let text = ''
    for (let i = 0; i < length; i++) {
      state = (state * 1103515245 + 12345) % 2147483648
      text += alphabet[state % alphabet.length]
    }
    yield text
  }
}

test('matches the brute-force oracle on fixed cases and seeded strings', () => {
  const fixed = ['a', 'ab', 'aa', 'cbbd', 'babad', 'racecar', 'forgeeksskeegfor', 'aAbBcCa', 'abcdefg', 'zzzzzzz']
  for (const s of [...fixed, ...samples(21, 300)]) {
    assert.equal(buildTrace(s).result, oracle(s), s)
  }
})

test('rejects empty strings, over-long strings, and characters outside the official alphabet', () => {
  assert.throws(() => parseInput(''), /between 1 and 1000/)
  assert.throws(() => parseInput('a'.repeat(1001)), /between 1 and 1000/)
  assert.throws(() => parseInput('ab-cd'), /only digits and English letters/)
  assert.equal(parseInput('  racecar  '), 'racecar')
})

test('frames use known phases and pseudocode lines, and cells are only referenced as a prefix', () => {
  const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
  for (const s of ['cbbd', 'racecar', 'v']) {
    const run = assertWorkspaceRun(algorithm, buildTrace(s))
    const last = run.frames.at(-1)
    assert.equal(last.phase, 'done')
    assert.equal(last.answer, run.result)
    run.frames.forEach(frame => {
      assert.ok(frame.known <= run.cells.length)
      assert.ok(pythonLineMap[frame.activeLine], `line ${frame.activeLine}`)
    })
  }
})

test('Python solution agrees with the oracle', () => {
  const inputs = ['a', 'ab', 'cbbd', 'racecar', 'aAbBcCa', ...samples(8, 60)]
  const script = `${python}\nimport json,sys\nprint(json.dumps([Solution().longestPalindrome(v) for v in json.loads(sys.argv[1])]))`
  let out
  try {
    out = execFileSync('python3', ['-c', script, JSON.stringify(inputs)], { encoding: 'utf8' })
  } catch (error) {
    if (error.code === 'ENOENT') return // python3 is unavailable on this machine
    throw error
  }
  assert.deepEqual(JSON.parse(out), inputs.map(oracle))
})
