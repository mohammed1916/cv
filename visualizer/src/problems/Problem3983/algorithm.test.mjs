import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput, python, code, pythonLineMap, alternatives, solveTwoPointerPerPosition, solveBruteForcePositions, solveTwoStateScan, solveNextOccurrencePointers } from './algorithm.js'

const solve = (s, t) => buildTrace({ s, t }).result

test('3983 official examples', () => {
  assert.equal(solve('cat', 'chat'), true)
  assert.equal(solve('plane', 'apple'), false)
})

test('3983 no replacement needed and a replacement at the ends', () => {
  assert.equal(solve('ab', 'xaxb'), true)
  // Replacing the first letter lets "zb" match inside "xb".
  assert.equal(solve('ab', 'xb'), true)
  // Two letters cannot both be fixed by one replacement.
  assert.equal(solve('abc', 'ca'), false)
})

test('3983 rejects uppercase letters', () => {
  assert.throws(() => parseInput('{"s":"Ab","t":"ab"}'))
})

// Independent oracle: try every position and every letter, then test subsequence directly.
function isSubsequence(a, b) {
  let k = 0
  for (const ch of b) if (k < a.length && a[k] === ch) k++
  return k === a.length
}

function oracle(s, t) {
  if (isSubsequence(s, t)) return true
  for (let i = 0; i < s.length; i++) {
    for (const c of 'abcdefghijklmnopqrstuvwxyz') {
      if (isSubsequence(s.slice(0, i) + c + s.slice(i + 1), t)) return true
    }
  }
  return false
}

test('3983 random strings match a brute-force oracle', () => {
  let seed = 3983
  // Use the high bits: the low bits of this generator repeat in short cycles.
  const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 16) % n }
  const word = len => Array.from({ length: len }, () => 'abc'[rnd(3)]).join('')
  for (let t = 0; t < 400; t++) {
    const s = word(1 + rnd(6))
    const tt = word(1 + rnd(8))
    assert.equal(solve(s, tt), oracle(s, tt), `${s} ${tt}`)
  }
})

test('3983 every trace frame points at a real line of the reference Python', () => {
  const pythonLines = python.split('\n')
  const codeLines = code.split('\n')
  const expected = {
    2: 'def canMakeSubsequence', 5: 'suffix = [-1]', 6: 'suffix[len(s)] = len(t)', 8: 'target_index = len(t) - 1',
    10: 'for source_index in range(len(s) - 1, 0, -1)', 11: 'while target_index >= 0', 12: 'target_index -= 1',
    14: 'if target_index < 0', 15: 'break', 17: 'suffix[source_index] = target_index', 18: 'target_index -= 1',
    20: 'return suffix', 31: 'if len(s) > len(t)', 32: 'return False', 34: 'suffix = find_suffix_matches()',
    36: 'target_index = -1', 38: 'for source_index in range(len(s))', 40: 'if has_available_position',
    41: 'return True', 43: 'target_index = find_next_match', 45: 'if target_index == len(t)', 46: 'break', 48: 'return False',
  }
  for (const [line, text] of Object.entries(expected)) assert.ok(pythonLines[line - 1].includes(text), `line ${line}: ${pythonLines[line - 1]}`)
  assert.equal(pythonLines.length, 48)
  for (const [s, t] of [['cat', 'chat'], ['plane', 'apple'], ['ab', 'xaxb'], ['abc', 'ca'], ['aa', 'aaa']]) {
    const run = buildTrace({ s, t })
    for (const frame of run.frames) {
      assert.ok(Number.isInteger(frame.pythonLine) && frame.pythonLine >= 1 && frame.pythonLine <= pythonLines.length, `${s} ${t}: line ${frame.pythonLine}`)
      assert.ok(pythonLines[frame.pythonLine - 1].trim().length > 0, `${s} ${t}: blank line ${frame.pythonLine}`)
      assert.equal(pythonLineMap[frame.activeLine], frame.pythonLine, `${s} ${t}: pseudocode ${frame.activeLine} maps to the wrong Python line`)
      assert.ok(codeLines[frame.activeLine - 1] !== undefined)
    }
  }
})

test('3983 alternatives carry their own code, python and intuition', () => {
  assert.equal(alternatives.length, 4)
  for (const alt of alternatives) {
    assert.ok(alt.code.length > 0 && alt.python.includes('def can_make_subsequence') && alt.intuition.length > 0)
    assert.ok(!alt.python.includes('canMakeSubsequence'))
  }
})

test('3983 alternatives agree with the reference on every pair up to length 5 over {a, b}', () => {
  const strings = []
  const gen = (prefix) => {
    if (prefix.length > 0) strings.push(prefix)
    if (prefix.length < 5) for (const c of 'ab') gen(prefix + c)
  }
  gen('')
  let pairs = 0
  for (const s of strings) {
    for (const t of strings) {
      const expected = solve(s, t)
      assert.equal(solveTwoPointerPerPosition(s, t), expected, `two pointers ${s} ${t}`)
      assert.equal(solveBruteForcePositions(s, t), expected, `brute force ${s} ${t}`)
      assert.equal(solveTwoStateScan(s, t), expected, `two-state scan ${s} ${t}`)
      assert.equal(solveNextOccurrencePointers(s, t), expected, `next occurrence ${s} ${t}`)
      pairs++
    }
  }
  assert.equal(pairs, 3844)
})
