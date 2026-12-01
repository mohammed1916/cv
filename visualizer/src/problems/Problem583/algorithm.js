// Deleting characters from both strings until they match is the same as keeping a longest common subsequence:
// every character outside it is deleted once, so the answer is m + n - 2 * LCS.

// Visual limit (not a solver limit): the trace stores a full copy of the table in every frame.
export const VISUAL_CELL_LIMIT = 900

export const phases = [
  { id: 'init', label: 'Start', description: 'Build an (m+1) by (n+1) table of zeros. dp[i][j] is the longest common subsequence of the first i characters of s1 and the first j characters of s2.' },
  { id: 'check_char', label: 'Compare characters', description: 'Compare the characters that end the prefixes for cell dp[i][j].' },
  { id: 'char_match', label: 'Match', description: 'The characters are equal, so extend the subsequence found for dp[i-1][j-1] by one.' },
  { id: 'char_nomatch', label: 'No match', description: 'The characters differ, so keep the better of dropping the last character of s1 or of s2.' },
  { id: 'compute_lcs', label: 'LCS length', description: 'The table is full, so dp[m][n] is the longest common subsequence length.' },
  { id: 'done', label: 'Complete', description: 'Deletions needed = m + n - 2 * LCS, since every character outside the common subsequence is deleted once.' },
]

// Input is a JSON object {"s1": "...", "s2": "..."}. Official bounds (checked against the local statement):
// each string has 1 to 500 characters, all lowercase English letters.
export function parseInput(text) {
  let source
  try {
    source = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with two strings, such as {"s1": "abc", "s2": "acb"}.')
  }
  if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('Input must be a JSON object with s1 and s2.')
  for (const name of ['s1', 's2']) {
    const value = source[name]
    if (typeof value !== 'string') throw new Error(`${name} must be a string.`)
    if (value.length < 1 || value.length > 500) throw new Error(`${name} must have between 1 and 500 characters.`)
    if (!/^[a-z]+$/.test(value)) throw new Error(`${name} must contain only lowercase English letters.`)
  }
  return { s1: source.s1, s2: source.s2 }
}

export function buildTrace({ s1, s2 }) {
  const m = s1.length
  const n = s2.length
  if (m * n > VISUAL_CELL_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_CELL_LIMIT} table cells (for example 30 by 30) are traced. The DP itself has no such limit.`)
  }
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const table = () => dp.map(row => row.slice())
  const frames = []

  frames.push({
    phase: 'init', activeLine: 3, i: null, j: null, charA: null, charB: null, match: null, dp: table(),
    lcs: null, deletions: null, result: null, done: false,
    why: `The table needs a row for every prefix of s1 (0 to ${m} characters) and a column for every prefix of s2 (0 to ${n}). The zero row and column are the empty prefixes.`, message: `Build a ${m + 1} by ${n + 1} table of zeros. dp[i][j] is the LCS length of s1[0..i-1] and s2[0..j-1].`,
  })

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const charA = s1[i - 1]
      const charB = s2[j - 1]
      frames.push({
        phase: 'check_char', activeLine: 6, i, j, charA, charB, match: null, dp: table(),
        lcs: null, deletions: null, result: null, done: false,
        why: `Cell dp[${i}][${j}] depends on whether the characters ending its two prefixes match, so the scan compares them first.`, compare: { left: { label: `s1[${i - 1}]`, value: charA }, right: { label: `s2[${j - 1}]`, value: charB }, op: '=', verdict: charA === charB ? 'Equal, so this cell extends the diagonal.' : 'Different, so this cell takes the better neighbour.' }, message: `Compare s1[${i - 1}] = '${charA}' with s2[${j - 1}] = '${charB}' for dp[${i}][${j}].`,
      })
      if (charA === charB) {
        dp[i][j] = dp[i - 1][j - 1] + 1
        frames.push({
          phase: 'char_match', activeLine: 7, i, j, charA, charB, match: true, dp: table(),
          lcs: null, deletions: null, result: null, done: false,
          why: `The characters match, so both strings can keep this character. The best common length so far is the diagonal cell plus one.`, message: `Match. dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1 = ${dp[i][j]}.`,
        })
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
        frames.push({
          phase: 'char_nomatch', activeLine: 9, i, j, charA, charB, match: false, dp: table(),
          lcs: null, deletions: null, result: null, done: false,
          why: `The characters differ, so one of them must be dropped. The cell keeps the larger of the two neighbours, since dropping either one is an option.`, compare: { left: { label: `dp[${i - 1}][${j}]`, value: dp[i - 1][j] }, right: { label: `dp[${i}][${j - 1}]`, value: dp[i][j - 1] }, op: '>=', verdict: 'The larger of the two is copied into this cell.' }, message: `No match. dp[${i}][${j}] = max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}.`,
        })
      }
    }
  }

  const lcs = dp[m][n]
  frames.push({
    phase: 'compute_lcs', activeLine: 10, i: m, j: n, charA: null, charB: null, match: null, dp: table(),
    lcs, deletions: null, result: null, done: false,
    why: `Both loops have finished their last row and column, so the loop stops here. The corner cell holds the longest common subsequence of the full strings.`, message: `LCS length = dp[${m}][${n}] = ${lcs}.`,
  })

  const result = m + n - 2 * lcs
  frames.push({
    phase: 'done', activeLine: 11, i: m, j: n, charA: null, charB: null, match: null, dp: table(),
    lcs, deletions: result, result, done: true,
    why: `Every character outside the common subsequence must be deleted once, so the answer is the total length minus twice the common length.`, message: `Return ${m} + ${n} - 2 x ${lcs} = ${result} deletions.`,
  })

  return { input: { s1, s2 }, result, frames }
}

export const code = [
  'FUNCTION minDeletions(s1, s2)',
  '  m ← length(s1), n ← length(s2)',
  '  dp ← (m+1) by (n+1) table filled with 0',
  '  FOR i ← 1 TO m',
  '    FOR j ← 1 TO n',
  '      IF s1[i-1] = s2[j-1] THEN',
  '        dp[i][j] ← dp[i-1][j-1] + 1',
  '      ELSE',
  '        dp[i][j] ← max(dp[i-1][j], dp[i][j-1])',
  '  lcs ← dp[m][n]',
  '  RETURN m + n - 2 × lcs',
]

export const python = `def min_deletions(s1, s2):
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    lcs = dp[m][n]
    return m + n - 2 * lcs`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
