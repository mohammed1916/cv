// 2D DP: dp[i][j] is true when s3[0..i+j-1] can be formed from s1[0..i-1] and s2[0..j-1].
// Each cell extends either a cell above (take the next character from s1) or a cell to the left (take it from s2).
export const phases = [
  { id: 'check', label: 'Length check', description: 'The three lengths must satisfy len(s1) + len(s2) = len(s3), otherwise no interleaving exists.' },
  { id: 'base', label: 'Empty prefixes', description: 'dp[0][0] is true because two empty strings interleave into the empty string.' },
  { id: 'column', label: 'Only s1', description: 'Column 0 uses only s1: each cell needs the previous one and a matching character.' },
  { id: 'row', label: 'Only s2', description: 'Row 0 uses only s2: each cell needs the previous one and a matching character.' },
  { id: 'cell', label: 'Fill cell', description: 'A cell is true if the cell above matches s1, or the cell to the left matches s2.' },
  { id: 'done', label: 'Complete', description: 'dp[m][n] answers whether all of s1 and s2 interleave into s3.' },
]

// Official constraints: each string is lowercase English letters. Lengths are not limited here.
// Visual limit (labelled): the table and frame snapshots stay readable for at most 20 characters
// in s1 or s2 and 40 in s3.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use a JSON object such as {"s1":"ab","s2":"cd","s3":"acbd"}.')
  }
  if (!data || typeof data !== 'object' || typeof data.s1 !== 'string' || typeof data.s2 !== 'string' || typeof data.s3 !== 'string') {
    throw new Error('The object needs string fields s1, s2 and s3.')
  }
  const { s1, s2, s3 } = data
  if (![s1, s2, s3].every(s => /^[a-z]*$/.test(s))) throw new Error('Strings must use lowercase English letters only.')
  if (s1.length > 20 || s2.length > 20) throw new Error('Visual limit: s1 and s2 may have at most 20 characters each.')
  if (s3.length > 40) throw new Error('Visual limit: s3 may have at most 40 characters.')
  return { s1, s2, s3 }
}

export function buildTrace({ s1, s2, s3 }) {
  const m = s1.length
  const n = s2.length
  const frames = []

  if (m + n !== s3.length) {
    const message = `len(s1) + len(s2) = ${m + n} is not len(s3) = ${s3.length}, so return false.`
    frames.push({ phase: 'check', activeLine: 3, why: `The two pieces must together use exactly the letters of s3. Here ${m} + ${n} = ${m + n}, but s3 has ${s3.length} letters, so the lengths are compared first.`, compare: { left: { label: 'len(s1) + len(s2)', value: m + n }, right: { label: 'len(s3)', value: s3.length }, op: '≠', verdict: 'Different, so no interleaving exists.' }, i: null, j: null, fromTop: null, fromLeft: null, s3Index: null, dp: [], known: [], result: null, message })
    frames.push({ phase: 'done', activeLine: 3, why: `The loop never starts here: the lengths differ, so the function stops with false before any table is built.`, compare: null, i: null, j: null, fromTop: null, fromLeft: null, s3Index: null, dp: [], known: [], result: false, message: `${message} Result: false.` })
    return { input: { s1, s2, s3 }, result: false, frames }
  }

  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false))
  const known = Array.from({ length: m + 1 }, () => Array(n + 1).fill(false))
  const snap = fields => frames.push({
    i: null, j: null, fromTop: null, fromLeft: null, s3Index: null, result: null,
    ...fields,
    dp: dp.map(row => [...row]),
    known: known.map(row => [...row]),
  })

  dp[0][0] = true
  known[0][0] = true
  snap({ phase: 'base', activeLine: 4, why: 'dp[0][0] is the starting point: taking nothing from s1 and nothing from s2 gives the empty prefix of s3, so every other cell builds on it.', i: 0, j: 0, message: 'dp[0][0] = true: two empty strings interleave into the empty string.' })

  for (let i = 1; i <= m; i++) {
    const fromTop = dp[i - 1][0]
    dp[i][0] = fromTop && s1[i - 1] === s3[i - 1]
    known[i][0] = true
    snap({ phase: 'column', activeLine: 5, why: `With no letters from s2 yet, dp[${i}][0] depends only on dp[${i - 1}][0] (${fromTop}) and whether s1[${i - 1}] = "${s1[i - 1]}" equals s3[${i - 1}] = "${s3[i - 1]}".`, compare: { left: { label: `s1[${i - 1}]`, value: s1[i - 1] }, right: { label: `s3[${i - 1}]`, value: s3[i - 1] }, op: s1[i - 1] === s3[i - 1] ? '=' : '≠', verdict: s1[i - 1] === s3[i - 1] ? 'Match, so the path can continue.' : 'No match, so this path is broken.' }, i, j: 0, fromTop, fromLeft: null, s3Index: i - 1,
      message: `dp[${i}][0]: dp[${i - 1}][0] is ${fromTop}, and s1[${i - 1}] = "${s1[i - 1]}" ${s1[i - 1] === s3[i - 1] ? 'matches' : 'does not match'} s3[${i - 1}] = "${s3[i - 1]}", so ${dp[i][0]}.` })
  }

  for (let j = 1; j <= n; j++) {
    const fromLeft = dp[0][j - 1]
    dp[0][j] = fromLeft && s2[j - 1] === s3[j - 1]
    known[0][j] = true
    snap({ phase: 'row', activeLine: 6, why: `With no letters from s1 yet, dp[0][${j}] depends only on dp[0][${j - 1}] (${fromLeft}) and whether s2[${j - 1}] = "${s2[j - 1]}" equals s3[${j - 1}] = "${s3[j - 1]}".`, compare: { left: { label: `s2[${j - 1}]`, value: s2[j - 1] }, right: { label: `s3[${j - 1}]`, value: s3[j - 1] }, op: s2[j - 1] === s3[j - 1] ? '=' : '≠', verdict: s2[j - 1] === s3[j - 1] ? 'Match, so the path can continue.' : 'No match, so this path is broken.' }, i: 0, j, fromTop: null, fromLeft, s3Index: j - 1,
      message: `dp[0][${j}]: dp[0][${j - 1}] is ${fromLeft}, and s2[${j - 1}] = "${s2[j - 1]}" ${s2[j - 1] === s3[j - 1] ? 'matches' : 'does not match'} s3[${j - 1}] = "${s3[j - 1]}", so ${dp[0][j]}.` })
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const s3Index = i + j - 1
      const fromTop = dp[i - 1][j] && s1[i - 1] === s3[s3Index]
      const fromLeft = dp[i][j - 1] && s2[j - 1] === s3[s3Index]
      dp[i][j] = fromTop || fromLeft
      known[i][j] = true
      snap({ phase: 'cell', activeLine: 9, why: `dp[${i}][${j}] is reached either by taking s1[${i - 1}] (from dp[${i - 1}][${j}] = ${dp[i - 1][j]}) or by taking s2[${j - 1}] (from dp[${i}][${j - 1}] = ${dp[i][j - 1]}). Both routes must place the same letter s3[${s3Index}] = "${s3[s3Index]}".`, compare: { left: { label: 'From above', value: fromTop }, right: { label: 'From left', value: fromLeft }, op: fromTop === fromLeft ? '=' : '≠', verdict: fromTop || fromLeft ? 'At least one route works, so this cell is true.' : 'Neither route works, so this cell is false.' }, i, j, fromTop, fromLeft, s3Index,
        message: `dp[${i}][${j}] uses s3[${s3Index}] = "${s3[s3Index]}". From above: ${fromTop}. From left: ${fromLeft}. Result: ${dp[i][j]}.` })
    }
  }

  const result = dp[m][n]
  snap({ phase: 'done', activeLine: 10, why: `The loop stops here because every row and column has been filled. dp[${m}][${n}] has used all of s1 and all of s2, so it is the answer.`, compare: null, i: m, j: n, fromTop: null, fromLeft: null, s3Index: null, result,
    message: `Result: dp[${m}][${n}] = ${result}, so s3 ${result ? 'is' : 'is not'} an interleaving.` })
  return { input: { s1, s2, s3 }, result, frames }
}

export const code = [
  'FUNCTION isInterleave(s1, s2, s3)',
  '  m ← length(s1), n ← length(s2)',
  '  IF m + n ≠ length(s3) THEN RETURN false',
  '  dp ← (m+1)×(n+1) table of false, dp[0][0] ← true',
  '  FOR i FROM 1 TO m: dp[i][0] ← dp[i-1][0] AND s1[i-1] = s3[i-1]',
  '  FOR j FROM 1 TO n: dp[0][j] ← dp[0][j-1] AND s2[j-1] = s3[j-1]',
  '  FOR i FROM 1 TO m',
  '    FOR j FROM 1 TO n',
  '      dp[i][j] ← (dp[i-1][j] AND s1[i-1] = s3[i+j-1]) OR (dp[i][j-1] AND s2[j-1] = s3[i+j-1])',
  '  RETURN dp[m][n]',
]

export const python = `def is_interleave(s1, s2, s3):
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for i in range(1, m + 1):
        dp[i][0] = dp[i - 1][0] and s1[i - 1] == s3[i - 1]
    for j in range(1, n + 1):
        dp[0][j] = dp[0][j - 1] and s2[j - 1] == s3[j - 1]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = (dp[i - 1][j] and s1[i - 1] == s3[i + j - 1]) or (dp[i][j - 1] and s2[j - 1] == s3[i + j - 1])
    return dp[m][n]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 9, 7: 11, 8: 12, 9: 13, 10: 14 }
