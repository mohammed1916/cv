// Longest Palindromic Substring by bottom-up DP: table[i][j] is true when s[i..j] is a palindrome.
export const phases = [
  { id: 'setup', label: 'Set up', description: 'Start with the first character as the best palindrome and an empty table.' },
  { id: 'init', label: 'Length 1', description: 'Every single character is a palindrome, so mark the diagonal.' },
  { id: 'check', label: 'Check window', description: 'For a window of length len, the ends must match, and the inner window must be a palindrome (length 2 needs only the match).' },
  { id: 'mark', label: 'Mark palindrome', description: 'The window is a palindrome, so store true in the table.' },
  { id: 'best', label: 'New best', description: 'This palindrome is longer than the best so far, so remember its start and length.' },
  { id: 'done', label: 'Return', description: 'Return the best palindrome as a substring.' },
]

// Official constraints: 1 <= s.length <= 1000; s contains only digits and English letters.
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s.length < 1 || s.length > 1000) throw new Error('s must have between 1 and 1000 characters.')
  if (!/^[A-Za-z0-9]+$/.test(s)) throw new Error('s may contain only digits and English letters.')
  return s
}

// Visual limit: the scene draws the full table only up to 30 characters. The trace still computes every cell.
export function buildTrace(s) {
  const n = s.length
  const table = Array.from({ length: n }, () => Array(n).fill(false))
  const cells = [] // computation order; frames refer to a prefix of this list, so no frame sees later cells
  const frames = []
  let start = 0
  let bestLen = 1
  const emit = fields => frames.push({ i: null, j: null, len: null, known: cells.length, isPalin: null, charsMatch: null,
    innerOk: null, compare: null, best: { start, len: bestLen }, ...fields })

  emit({ why: `Every string has a palindrome of length 1, so start with s[0] = '${s[0]}' as the best (length 1).`, phase: 'setup', activeLine: 3, message: `n = ${n}. Start with the first character as the best palindrome.` })
  emit({ why: 'A table records every window, so each one can be checked against its inside later.', phase: 'setup', activeLine: 4, message: `The table is ${n} × ${n} and starts with every cell false.` })

  for (let i = 0; i < n; i++) {
    table[i][i] = true
    cells.push({ i, j: i, value: true })
    emit({ why: `A single character, '${s[i]}', reads the same both ways, so table[${i}][${i}] is true.`, phase: 'init', activeLine: 5, i, j: i, len: 1, isPalin: true,
      message: `'${s[i]}' at index ${i} is a single-character palindrome.` })
  }

  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1
      const charsMatch = s[i] === s[j]
      const innerOk = len <= 2 ? true : table[i + 1][j - 1]
      const isPalin = charsMatch && innerOk
      emit({ why: `Window s[${i}..${j}] (length ${len}) is a palindrome only if s[${i}] and s[${j}] match and its inside is a palindrome.`, compare: { left: { label: `s[${i}]`, value: s[i] }, right: { label: `s[${j}]`, value: s[j] }, op: charsMatch ? '=' : '≠', verdict: charsMatch ? 'Same character, so the ends can match.' : 'Different characters, so this window is not a palindrome.' }, phase: 'check', activeLine: 9, i, j, len, charsMatch, innerOk, isPalin,
        message: charsMatch
          ? (len <= 2 ? `s[${i}] = s[${j}] = '${s[i]}' and the window has no inside, so it is a palindrome.`
            : `s[${i}] = s[${j}] = '${s[i]}', and the inside s[${i + 1}..${j - 1}] is ${innerOk ? 'a palindrome' : 'not a palindrome'}.`)
          : `s[${i}] = '${s[i]}' differs from s[${j}] = '${s[j]}', so the window is not a palindrome.` })
      cells.push({ i, j, value: isPalin })
      if (!isPalin) continue
      table[i][j] = true
      emit({ why: `s[${i}..${j}] passed both checks, so table[${i}][${j}] becomes true and later windows of length ${len + 2} can use it.`, phase: 'mark', activeLine: 10, i, j, len, isPalin: true, charsMatch, innerOk,
        message: `Store true for s[${i}..${j}] = "${s.slice(i, j + 1)}".` })
      const prevBest = bestLen
      if (len > bestLen) {
        start = i
        bestLen = len
        emit({ why: `Length ${len} is compared with the best length ${prevBest}; only a longer palindrome replaces the best.`, compare: { left: { label: 'New length', value: len }, right: { label: 'Best so far', value: prevBest }, op: '>', verdict: 'Longer, so it becomes the best.' }, phase: 'best', activeLine: 11, i, j, len, isPalin: true, charsMatch, innerOk,
          message: `"${s.slice(i, j + 1)}" is the longest palindrome so far (length ${len}).` })
      }
    }
  }

  const result = s.slice(start, start + bestLen)
  emit({ why: 'Every window has been checked, so the best palindrome is the answer.', phase: 'done', activeLine: 12, answer: result, known: cells.length,
    message: `Return "${result}".` })
  return { input: s, result, frames, cells }
}

export const code = [
  'FUNCTION longestPalindrome(s)',
  '  n ← length(s)',
  '  start ← 0, bestLen ← 1',
  '  table ← n × n grid, every cell false',
  '  FOR i ← 0 TO n − 1: table[i][i] ← true',
  '  FOR len ← 2 TO n',
  '    FOR i ← 0 TO n − len',
  '      j ← i + len − 1',
  '      IF s[i] = s[j] AND (len ≤ 2 OR table[i+1][j−1]) THEN',
  '        table[i][j] ← true',
  '        IF len > bestLen THEN start ← i, bestLen ← len',
  '  RETURN the substring of s from start with length bestLen',
]

export const python = `class Solution(object):
    def longestPalindrome(self, s):
        n = len(s)
        start, max_length = 0, 1
        dp = [[False] * n for _ in range(n)]
        for i in range(n):
            dp[i][i] = True
        for length in range(2, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                if s[i] == s[j] and (length <= 2 or dp[i + 1][j - 1]):
                    dp[i][j] = True
                    if length > max_length:
                        start, max_length = i, length
        return s[start:start + max_length]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12, 11: 13, 12: 15 }
