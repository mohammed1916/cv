// Wildcard matching by bottom-up dynamic programming over prefixes.
// dp[i][j] is true when the first i characters of s match the first j characters of p.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set dp[0][0] = true: the empty text matches the empty pattern.' },
  { id: 'base', label: 'Empty text', description: 'A star can match the empty text, so dp[0][j] copies dp[0][j-1] when p[j-1] is a star.' },
  { id: 'star', label: 'Star', description: 'A star either matches nothing (dp[i][j-1]) or absorbs one more character of s (dp[i-1][j]).' },
  { id: 'match', label: 'Letter or ?', description: 'A letter or ? consumes one character from each string, so the cell copies dp[i-1][j-1].' },
  { id: 'no-match', label: 'Mismatch', description: 'A different letter cannot consume the character, so the cell stays false.' },
  { id: 'done', label: 'Complete', description: 'dp[m][n] answers whether the whole of s matches the whole of p.' },
]

// Visual limit (not a solver limit): the step-by-step table is drawn for short strings only.
export const VISUAL_LIMIT = 30

// Official constraints: s and p have at most 2000 characters; s uses lowercase letters only;
// p uses lowercase letters, '?' and '*'.
export function parseInput(text) {
  let value = text
  if (typeof value === 'string') {
    try { value = JSON.parse(value) } catch { throw new Error('Use JSON with string fields s and p, such as {"s":"aa","p":"a*"}.') }
  }
  if (!value || typeof value !== 'object' || typeof value.s !== 'string' || typeof value.p !== 'string') {
    throw new Error('Provide both s and p as strings.')
  }
  const { s, p } = value
  if (s.length > 2000 || p.length > 2000) throw new Error('Each string may have at most 2000 characters.')
  if (!/^[a-z]*$/.test(s)) throw new Error('s may contain only lowercase letters.')
  if (!/^[a-z?*]*$/.test(p)) throw new Error('p may contain only lowercase letters, ? and *.')
  return { s, p }
}

export function buildTrace({ s, p }) {
  if (s.length > VISUAL_LIMIT || p.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step-by-step table shows at most ${VISUAL_LIMIT} characters per string.`)
  }
  const m = s.length
  const n = p.length
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false))
  const frames = []
  // Each frame copies the table, so seeking backwards never shows a later cell.
  const push = fields => frames.push({ why: null, compare: null, ...fields, dp: dp.map(row => [...row]) })

  dp[0][0] = true
  push({ phase: 'init', i: 0, j: 0, sources: [], activeLine: 4, why: 'Empty text and empty pattern match, which seeds the whole table.', message: 'dp[0][0] = true: the empty text matches the empty pattern.' })

  for (let j = 1; j <= n; j++) {
    if (p[j - 1] === '*') {
      dp[0][j] = dp[0][j - 1]
      push({ phase: 'base', i: 0, j, sources: [[0, j - 1]], activeLine: 6,
        why: `p[${j - 1}] is a star, and a star can match the empty text, so dp[0][${j}] copies dp[0][${j - 1}] = ${dp[0][j - 1]}.`,
        compare: { left: { label: `p[${j - 1}]`, value: p[j - 1] }, right: { label: 'star', value: '*' }, op: '=', verdict: 'It is a star, so the cell copies its left neighbour.' },
        message: `p[${j - 1}] is '*': dp[0][${j}] = dp[0][${j - 1}] = ${dp[0][j]}.` })
    }
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const pc = p[j - 1]
      if (pc === '*') {
        dp[i][j] = dp[i - 1][j] || dp[i][j - 1]
        push({ phase: 'star', i, j, sources: [[i - 1, j], [i, j - 1]], activeLine: 9,
          why: `The star at p[${j - 1}] can match nothing (dp[${i}][${j - 1}] = ${dp[i][j - 1]}) or absorb s[${i - 1}] (dp[${i - 1}][${j}] = ${dp[i - 1][j]}), so both neighbours are checked.`,
          compare: { left: { label: `p[${j - 1}]`, value: pc }, right: { label: 'star', value: '*' }, op: '=', verdict: 'It is a star, so either neighbour can supply the match.' },
          message: `'*' at p[${j - 1}]: dp[${i}][${j}] = dp[${i - 1}][${j}] OR dp[${i}][${j - 1}] = ${dp[i][j]}.` })
      } else if (pc === '?' || pc === s[i - 1]) {
        dp[i][j] = dp[i - 1][j - 1]
        push({ phase: 'match', i, j, sources: [[i - 1, j - 1]], activeLine: 10,
          why: `${pc === '?' ? `p[${j - 1}] is ?, which matches any single character` : `p[${j - 1}] = '${pc}' equals s[${i - 1}]`}, so both characters are consumed and dp[${i - 1}][${j - 1}] = ${dp[i - 1][j - 1]} decides this cell.`,
          compare: { left: { label: `p[${j - 1}]`, value: pc }, right: { label: `s[${i - 1}]`, value: s[i - 1] }, op: '=', verdict: pc === '?' ? '? matches any single letter.' : 'The letters are equal, so they match.' },
          message: `'${pc}' matches s[${i - 1}] = '${s[i - 1]}': dp[${i}][${j}] = dp[${i - 1}][${j - 1}] = ${dp[i][j]}.` })
      } else {
        push({ phase: 'no-match', i, j, sources: [], activeLine: 11,
          why: `p[${j - 1}] = '${pc}' is neither a star nor ?, and it differs from s[${i - 1}] = '${s[i - 1]}', so no match can end at dp[${i}][${j}].`,
          compare: { left: { label: `p[${j - 1}]`, value: pc }, right: { label: `s[${i - 1}]`, value: s[i - 1] }, op: '≠', verdict: 'Different letters, so the cell stays false.' },
          message: `p[${j - 1}] = '${pc}' differs from s[${i - 1}] = '${s[i - 1]}': dp[${i}][${j}] stays false.` })
      }
    }
  }

  const result = dp[m][n]
  push({ phase: 'done', i: m, j: n, sources: [], activeLine: 12, why: `The table is filled, and dp[${m}][${n}] covers all of s (${m} characters) against all of p (${n} characters).`, message: `Result: dp[${m}][${n}] = ${result}.` })
  return { input: { s, p }, result, frames }
}

export const code = [
  'FUNCTION isMatch(s, p)',
  '  m ← length(s); n ← length(p)',
  '  dp ← table of (m+1) by (n+1) cells, all false',
  '  dp[0][0] ← true',
  '  FOR j FROM 1 TO n',
  "    IF p[j-1] is '*' THEN dp[0][j] ← dp[0][j-1]",
  '  FOR i FROM 1 TO m',
  '    FOR j FROM 1 TO n',
  "      IF p[j-1] is '*' THEN dp[i][j] ← dp[i-1][j] OR dp[i][j-1]",
  "      ELSE IF p[j-1] is '?' OR p[j-1] = s[i-1] THEN dp[i][j] ← dp[i-1][j-1]",
  '      ELSE dp[i][j] stays false',
  '  RETURN dp[m][n]',
]

export const python = `def is_match(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(1, n + 1):
        if p[j - 1] == '*':
            dp[0][j] = dp[0][j - 1]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == '*':
                dp[i][j] = dp[i - 1][j] or dp[i][j - 1]
            elif p[j - 1] == '?' or p[j - 1] == s[i - 1]:
                dp[i][j] = dp[i - 1][j - 1]
    return dp[m][n]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 9, 9: 10, 10: 12, 11: 12, 12: 14 }
