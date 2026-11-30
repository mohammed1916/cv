// Bottom-up table: dp[i][j] = fewest insert, delete or replace operations that turn word1[0..i) into word2[0..j).
export const phases = [
  { id: 'init', label: 'Table', description: 'Create a table with one row and one column for each prefix, including the empty prefix.' },
  { id: 'base', label: 'Empty prefix', description: 'Converting a prefix to the empty string needs one deletion per character; converting the empty string to a prefix needs one insertion per character.' },
  { id: 'match', label: 'Match', description: 'The last characters are equal, so no operation is needed: reuse the diagonal cell.' },
  { id: 'mismatch', label: 'Mismatch', description: 'The last characters differ: pay one operation and take the cheapest of delete, insert or replace.' },
  { id: 'done', label: 'Answer', description: 'The bottom-right cell covers both whole words.' },
]

// Input: two lines. Line 1 is word1 and line 2 is word2 (either line may be empty).
// Assumed official rules (verify): each word has at most 500 lowercase English letters.
export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n')
  if (lines.length !== 2) throw new Error('Enter word1 on the first line and word2 on the second line.')
  const [word1, word2] = lines
  for (const word of [word1, word2]) {
    if (!/^[a-z]*$/.test(word)) throw new Error('Words may use only lowercase English letters.')
    if (word.length > 500) throw new Error('Each word may be at most 500 characters.')
  }
  return { word1, word2 }
}

export function buildTrace({ word1, word2 }) {
  const m = word1.length
  const n = word2.length
  const frames = []
  const dp = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1 }, () => null))
  const snapshot = () => dp.map(row => [...row])
  const push = fields => frames.push({ ...fields, table: snapshot() })

  push({ phase: 'init', i: -1, j: -1, activeLine: 3, neighbors: null, why: 'Allocate the table so each prefix pair has a cell, including the empty prefixes.', compare: null, message: `Create a ${m + 1} by ${n + 1} table for the prefixes.` })

  for (let i = 0; i <= m; i++) {
    dp[i][0] = i
    push({ phase: 'base', i, j: 0, activeLine: 4, neighbors: null, why: `The first ${i} character${i === 1 ? '' : 's'} of word1 have no partner in the empty word2, so each one is deleted.`, compare: null, message: `Prefix of word1 length ${i} becomes "" with ${i} deletion${i === 1 ? '' : 's'}.` })
  }
  for (let j = 0; j <= n; j++) {
    dp[0][j] = j
    push({ phase: 'base', i: 0, j, activeLine: 5, neighbors: null, why: `The first ${j} character${j === 1 ? '' : 's'} of word2 have no partner in the empty word1, so each one is inserted.`, compare: null, message: `"" becomes prefix of word2 length ${j} with ${j} insertion${j === 1 ? '' : 's'}.` })
  }

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const a = word1[i - 1]
      const b = word2[j - 1]
      if (a === b) {
        dp[i][j] = dp[i - 1][j - 1]
        push({ phase: 'match', i, j, activeLine: 8, neighbors: { diagonal: dp[i - 1][j - 1] }, why: 'Equal last characters need no edit, so the diagonal cost carries over.', compare: { left: { label: `word1[${i - 1}]`, value: a }, right: { label: `word2[${j - 1}]`, value: b }, op: '===', verdict: 'Equal, so no operation is needed.' },
          message: `word1[${i - 1}] = '${a}' equals word2[${j - 1}] = '${b}': dp = diagonal ${dp[i - 1][j - 1]}.` })
      } else {
        const neighbors = { delete: dp[i - 1][j], insert: dp[i][j - 1], replace: dp[i - 1][j - 1] }
        dp[i][j] = 1 + Math.min(neighbors.delete, neighbors.insert, neighbors.replace)
        push({ phase: 'mismatch', i, j, activeLine: 9, neighbors, why: `'${a}' and '${b}' differ, so one edit is needed; the cheapest neighbour is ${Math.min(neighbors.delete, neighbors.insert, neighbors.replace)}.`, compare: { left: { label: `word1[${i - 1}]`, value: a }, right: { label: `word2[${j - 1}]`, value: b }, op: '!==', verdict: 'Different, so pay one operation and take the cheapest neighbour.' },
          message: `'${a}' ≠ '${b}': 1 + min(delete ${neighbors.delete}, insert ${neighbors.insert}, replace ${neighbors.replace}) = ${dp[i][j]}.` })
      }
    }
  }

  const result = dp[m][n]
  push({ phase: 'done', i: m, j: n, activeLine: 10, neighbors: null, why: 'The bottom-right cell covers both whole words, so its value is the answer.', compare: null, message: `Answer dp[${m}][${n}] = ${result} operations.` })
  return { input: { word1, word2 }, result, frames }
}

export const code = [
  'FUNCTION minDistance(word1, word2)',
  '  m ← length(word1), n ← length(word2)',
  '  dp ← table of (m + 1) rows and (n + 1) columns',
  '  FOR i ← 0 TO m: dp[i][0] ← i',
  '  FOR j ← 0 TO n: dp[0][j] ← j',
  '  FOR i ← 1 TO m',
  '    FOR j ← 1 TO n',
  '      IF word1[i−1] = word2[j−1] THEN dp[i][j] ← dp[i−1][j−1]',
  '      ELSE dp[i][j] ← 1 + min(dp[i−1][j], dp[i][j−1], dp[i−1][j−1])',
  '  RETURN dp[m][n]',
]

export const python = `def min_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 9, 8: 10, 9: 13, 10: 14 }
