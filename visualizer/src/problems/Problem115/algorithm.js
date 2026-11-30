// Two-dimensional DP: dp[i][j] counts ways to form t[0..j) from s[0..i) by choosing positions in s.
export const phases = [
  { id: 'init', label: 'Start', description: 'Create a zero table with one row per prefix of s and one column per prefix of t.' },
  { id: 'base', label: 'Base column', description: 'The empty target can be formed in exactly one way from any prefix of s.' },
  { id: 'visit', label: 'Choose cell', description: 'Fill dp[i][j]: the first i characters of s against the first j characters of t.' },
  { id: 'skip', label: 'Skip character', description: 'Ignoring s[i-1] keeps every way counted in the row above.' },
  { id: 'compare', label: 'Compare', description: 'If s[i-1] equals t[j-1], s[i-1] can also finish the target prefix.' },
  { id: 'match', label: 'Use character', description: 'Add the ways that end with s[i-1] matched to t[j-1].' },
  { id: 'done', label: 'Complete', description: 'dp[len s][len t] counts every choice of positions in s that spells t.' },
]

// Visual limit: each string has 1 to 30 characters. The official bound is larger and is not checked here.
const MAX_LEN = 30
export function parseInput(text) {
  let data
  try { data = JSON.parse(text) } catch { throw new Error('Input must be JSON, e.g. {"s": "rabbbit", "t": "rabbit"}.') }
  if (!data || typeof data !== 'object' || typeof data.s !== 'string' || typeof data.t !== 'string') {
    throw new Error('Input must be an object with string fields "s" and "t".')
  }
  const s = Array.from(data.s), t = Array.from(data.t)
  if (s.length < 1 || t.length < 1) throw new Error('Both s and t need at least one character.')
  if (s.length > MAX_LEN || t.length > MAX_LEN) throw new Error(`Use at most ${MAX_LEN} characters per string for the visual trace.`)
  return { s: data.s, t: data.t }
}

export function buildTrace(input) {
  const s = Array.from(input.s), t = Array.from(input.t)
  const m = s.length, n = t.length
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const frames = []
  const snap = (phase, activeLine, message, extra = {}) =>
    frames.push({ phase, activeLine, message, table: dp.map(row => [...row]), compare: null, why: null, ...extra })

  snap('init', 2, `Make a table with ${m + 1} rows and ${n + 1} columns, all zero.`, { why: `Each of the ${m + 1} prefixes of s needs a count against each of the ${n + 1} prefixes of t, so the ${m + 1} by ${n + 1} table keeps all of them.` })
  for (let i = 0; i <= m; i++) dp[i][0] = 1
  snap('base', 3, 'The empty target has exactly one way to form, so column 0 is 1 in every row.', { why: `The empty target is spelled by choosing nothing from s, which is one way, so dp[i][0] = 1 for all i from 0 to ${m}.` })
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cell = { i, j }
      snap('visit', 5, `Fill cell (${i}, ${j}): the first ${i} source character(s) against the first ${j} target character(s).`, { cell, why: `dp[${i}][${j}] asks how many ways the first ${i} characters of s spell the first ${j} characters of t.` })
      dp[i][j] = dp[i - 1][j]
      snap('skip', 6, `Skip s[${i - 1}] = '${s[i - 1]}': keep ${dp[i][j]} from the row above.`, { cell, why: `Dropping s[${i - 1}] leaves the first ${i - 1} characters of s, so the ${dp[i][j]} ways already in dp[${i - 1}][${j}] carry over unchanged.` })
      const matches = s[i - 1] === t[j - 1]
      snap('compare', 7, matches
        ? `s[${i - 1}] = '${s[i - 1]}' equals t[${j - 1}], so this source character can finish the target prefix.`
        : `s[${i - 1}] = '${s[i - 1]}' differs from t[${j - 1}] = '${t[j - 1]}', so nothing is added.`, { cell, matches, why: matches
        ? `s[${i - 1}] and t[${j - 1}] are both '${s[i - 1]}', so s[${i - 1}] can be the character that finishes t[0..${j}).`
        : `s[${i - 1}] = '${s[i - 1]}' cannot finish t[0..${j}) here, because t[${j - 1}] = '${t[j - 1]}' is different.`, compare: { left: { label: `s[${i - 1}]`, value: s[i - 1] }, right: { label: `t[${j - 1}]`, value: t[j - 1] }, op: matches ? '=' : '≠', verdict: matches ? 'They match, so the diagonal is added.' : 'They differ, so nothing is added.' } })
      if (matches) {
        dp[i][j] += dp[i - 1][j - 1]
        snap('match', 7, `Add dp[${i - 1}][${j - 1}] = ${dp[i - 1][j - 1]}: the cell becomes ${dp[i][j]}.`, { cell, matches, pythonLine: 10, why: `Using s[${i - 1}] for t[${j - 1}] means the first ${j - 1} characters of t must come from the first ${i - 1} of s, which is dp[${i - 1}][${j - 1}] = ${dp[i - 1][j - 1]} ways.` })
      }
    }
  }
  const result = dp[m][n]
  snap('done', 8, `${result} distinct choice(s) of positions in s spell t.`, { why: `The loop stops here because i has reached ${m} and j has reached ${n}, so dp[${m}][${n}] = ${result} holds the whole count.` })
  return { input, result, frames }
}

export const code = [
  { line: 1, text: 'count distinct subsequences of s equal to t' },
  { line: 2, text: 'let dp be a table of (len s + 1) by (len t + 1)' },
  { line: 3, text: 'dp[i][0] = 1 for every prefix length i' },
  { line: 4, text: 'for i from 1 to len s' },
  { line: 5, text: 'for j from 1 to len t' },
  { line: 6, text: 'dp[i][j] = dp[i - 1][j]' },
  { line: 7, text: 'if s[i - 1] equals t[j - 1] add dp[i - 1][j - 1]' },
  { line: 8, text: 'return dp[len s][len t]' },
]

export const python = `def num_distinct(s, t):
    m, n = len(s), len(t)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = 1
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = dp[i - 1][j]
            if s[i - 1] == t[j - 1]:
                dp[i][j] += dp[i - 1][j - 1]
    return dp[m][n]`

// Pseudocode line -> Python line of the same operation (match frames carry their own pythonLine).
export const pythonLineMap = { 1: 1, 2: 3, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 11 }
