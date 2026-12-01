// Interval DP over substrings: dp[i][j] is the longest palindromic subsequence inside s[i..j].
// Substrings are filled by increasing length, so the shorter inner substring is always ready.

export const VISUAL_LIMIT = 24

export const phases = [
  { id: 'init', label: 'Start', description: 'Create the n × n table of zeros and mark every single letter as a palindrome of length 1.' },
  { id: 'loop', label: 'Pick substring', description: 'Choose the substring s[i..j] of the current length and look at its two end letters.' },
  { id: 'match', label: 'Ends match', description: 'The end letters match, so the inner palindrome grows by two.' },
  { id: 'mismatch', label: 'Ends differ', description: 'The end letters differ, so drop one end and keep the better inner answer.' },
  { id: 'done', label: 'Complete', description: 'dp[0][n-1] holds the longest palindromic subsequence of the whole string.' },
]

// Official constraints (unverified against raw statement): 1 <= length <= 1000, lowercase English letters.
// Visual limit: the DP table is drawn for at most 24 characters; the Python solution has no such limit.
export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (s.length === 0) throw new Error('Enter at least one lowercase letter.')
  if (!/^[a-z]+$/.test(s)) throw new Error('Use only lowercase letters a to z.')
  if (s.length > VISUAL_LIMIT) throw new Error(`Visual limit: the DP table is drawn for at most ${VISUAL_LIMIT} characters.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const n = s.length
  const dp = Array.from({ length: n }, () => Array(n).fill(0))
  const snapshot = () => dp.map(row => [...row])
  const push = fields => frames.push({ i: -1, j: -1, len: 0, dp: snapshot(), ...fields })

  push({ phase: 'init', activeLine: 2, why: `An empty palindrome has no letters, so every cell starts at 0 until a substring is measured. The table is ${n}×${n} for the ${n} letters of "${s}".`, message: `Start with an ${n}×${n} table of zeros for "${s}".` })
  for (let i = 0; i < n; i++) dp[i][i] = 1
  push({ phase: 'init', activeLine: 3, why: 'A single letter is already a palindrome of length 1, so each diagonal cell dp[i][i] is 1 before any longer substring is checked.', message: 'Every single letter is a palindrome of length 1, so the diagonal is 1.' })

  for (let len = 2; len <= n; len++) {
    push({ phase: 'loop', activeLine: 4, len, why: `Substrings of length ${len} need the answers for shorter substrings inside them, and those are already filled. Work through every start position for length ${len}.`, message: `Fill substrings of length ${len}.` })
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1
      const endCompare = {
        left: { label: `s[${i}]`, value: s[i] },
        right: { label: `s[${j}]`, value: s[j] },
        op: '=',
        verdict: s[i] === s[j] ? 'The ends match, so they can wrap the inner palindrome.' : 'The ends differ, so only one of them can be kept.',
      }
      push({ phase: 'loop', activeLine: 6, i, j, len, compare: endCompare, why: `Look at the substring s[${i}..${j}] = "${s.slice(i, j + 1)}". Its outer letters decide the next value, so compare '${s[i]}' with '${s[j]}'.`, message: `Substring s[${i}..${j}] = "${s.slice(i, j + 1)}": compare s[${i}] = '${s[i]}' with s[${j}] = '${s[j]}'.` })
      if (s[i] === s[j]) {
        const inner = dp[i + 1][j - 1]
        dp[i][j] = inner + 2
        push({ phase: 'match', activeLine: 7, i, j, len, why: `Both ends are '${s[i]}', so both can join the palindrome. The inner answer ${inner} gains 2, giving ${dp[i][j]}.`, message: `Ends match: dp[${i}][${j}] = inner ${inner} + 2 = ${dp[i][j]}.` })
      } else {
        const below = dp[i + 1][j]
        const left = dp[i][j - 1]
        dp[i][j] = Math.max(below, left)
        push({ phase: 'mismatch', activeLine: 8, i, j, len,
          compare: { left: { label: `dp[${i + 1}][${j}] (drop left end)`, value: below }, right: { label: `dp[${i}][${j - 1}] (drop right end)`, value: left }, op: 'max', verdict: `${Math.max(below, left)} is kept as dp[${i}][${j}].` },
          why: `Only one end can be dropped. Dropping the left end gives ${below}; dropping the right end gives ${left}. Keep the larger, ${dp[i][j]}.`,
          message: `Ends differ: dp[${i}][${j}] = max(${below}, ${left}) = ${dp[i][j]}.` })
      }
    }
  }

  const result = n === 0 ? 0 : dp[0][n - 1]
  push({ phase: 'done', activeLine: 9, i: 0, j: n - 1, len: n, why: `The length loop stops here because every substring length up to ${n} is filled. The whole string's cell dp[0][${n - 1}] is therefore final: ${result}.`, message:`Done. Longest palindromic subsequence length: ${result}.` })
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION longestPalindromeSubseq(s)',
  '  n ← length(s); dp ← n × n table of zeros',
  '  FOR i FROM 0 TO n-1: dp[i][i] ← 1',
  '  FOR len FROM 2 TO n',
  '    FOR i FROM 0 TO n - len',
  '      j ← i + len - 1',
  '      IF s[i] = s[j] THEN dp[i][j] ← dp[i+1][j-1] + 2',
  '      ELSE dp[i][j] ← max(dp[i+1][j], dp[i][j-1])',
  '  RETURN dp[0][n-1]',
]

export const python = `def longest_palindrome_subseq(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n):
        dp[i][i] = 1
    for length in range(2, n + 1):
        for i in range(0, n - length + 1):
            j = i + length - 1
            if s[i] == s[j]:
                dp[i][j] = dp[i + 1][j - 1] + 2
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1] if n else 0`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 9, 8: 12, 9: 13 }
