// Original teaching model. The example words are invented for this visualization.
// dp[i][j] is the longest common subsequence length of the first i letters of one word and the first j letters of the other.

export const idea = 'We fill each cell of the table and repeat for every pair of letters until the bottom-right cell holds the answer.'

export const phases = [
  { id: 'init', label: 'Set up', description: 'Empty prefixes share no letters, so the first row and column are zero.' },
  { id: 'match', label: 'Match', description: 'Equal letters extend the diagonal from the cell above and to the left.' },
  { id: 'no-match', label: 'Skip one', description: 'Unequal letters keep the better of dropping either last letter.' },
  { id: 'done', label: 'Result', description: 'The bottom-right cell is the common subsequence length.' },
]

export const code = `function longestCommonSubsequence(first, second) {
  const a = first.length
  const b = second.length
  const dp = Array.from({ length: a + 1 }, () => Array(b + 1).fill(0))
  for (let i = 1; i <= a; i++) {
    for (let j = 1; j <= b; j++) {
      if (first[i - 1] === second[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
    }
  }
  return dp[a][b]
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const at = key => {
  const index = code.findIndex(line => line.text.includes(key))
  if (index < 0) throw new Error(`Missing code line: ${key}`)
  return index + 1
}
const pyAt = key => python.split('\n').findIndex(l => l.includes(key)) + 1


export const python = `def common_length(first, second):
    a, b = len(first), len(second)
    dp = [[0] * (b + 1) for _ in range(a + 1)]
    for i in range(1, a + 1):
        for j in range(1, b + 1):
            if first[i - 1] == second[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[a][b]`

export const inputLabel = 'Two words (JSON array of two strings)'
export const complexity = 'O(a × b) time and space, where a and b are the two word lengths.'
export const examples = [
  { label: 'Sample', input: '["stream","taste"]' },
  { label: 'Shared tail', input: '["ocean","lean"]' },
  { label: 'No shared letter', input: '["abc","xyz"]' },
  { label: 'Identical single letters', input: '["a","a"]' },
  { label: 'Longest reversed words', input: '["abcdefgh","hgfedcba"]' },
  { label: 'Repeated letters of different length', input: '["zz","zzz"]' },
  { label: 'Long run: 8 letter words', input: '["twxkcyhh","xxryjmzu"]' },
]

export function parseInput(text) {
  const pair = JSON.parse(text)
  if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(word => typeof word === 'string')) throw new Error('Enter a JSON array with exactly two strings.')
  if (pair.some(word => word.length < 1 || word.length > 10 || !/^[a-z]+$/.test(word))) throw new Error('Each word needs 1 to 10 lowercase letters (visual limit: the table is drawn for up to 10 letters per word).')
  return pair
}

export function buildTrace([first, second]) {
  const a = first.length, b = second.length
  const dp = Array.from({ length: a + 1 }, () => Array(b + 1).fill(null))
  for (let i = 0; i <= a; i++) dp[i][0] = 0
  for (let j = 0; j <= b; j++) dp[0][j] = 0
  const snap = extra => ({ first, second, table: dp.map(row => [...row]), cell: null, same: null, ...extra })
  const frames = [{
    phase: 'init', activeLine: at('const a = first.length'), pythonLine: pyAt('a, b = len'),
    message: `Start with the empty prefixes. Each cell will hold the best common length for one prefix of ${first} against one prefix of ${second}.`,
    why: `${idea} Empty prefixes share no letters, so the first row and column start at zero.`,
    compare: null,
    snapshot: snap(),
  }]

  for (let i = 1; i <= a; i++) {
    for (let j = 1; j <= b; j++) {
      const same = first[i - 1] === second[j - 1]
      if (same) dp[i][j] = dp[i - 1][j - 1] + 1
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
      const left = dp[i - 1][j - 1]
      const up = dp[i - 1][j]
      const sideways = dp[i][j - 1]
      frames.push({
        phase: same ? 'match' : 'no-match',
        activeLine: at(same ? 'dp[i][j] = dp[i - 1][j - 1] + 1' : 'dp[i][j] = Math.max('),
        pythonLine: pyAt(same ? 'dp[i][j] = dp[i - 1][j - 1] + 1' : 'dp[i][j] = max('),
        message: same
          ? `${first[i - 1]} matches ${second[j - 1]}, so the diagonal cell extends to ${dp[i][j]}.`
          : `${first[i - 1]} and ${second[j - 1]} differ, so keep the longer neighbour: ${dp[i][j]}.`,
        why: same
          ? `Cell (${i}, ${j}) compares the letter ${first[i - 1]} with ${second[j - 1]}, which match. The diagonal cell holds ${left}, so this cell takes ${left} + 1 = ${dp[i][j]}.`
          : `Cell (${i}, ${j}) compares ${first[i - 1]} with ${second[j - 1]}, which differ. We keep the larger of the cell above (${up}) and the cell to the left (${sideways}), which is ${dp[i][j]}.`,
        compare: same
          ? { left: { label: `${first[i - 1]} from first`, value: first[i - 1] }, right: { label: `${second[j - 1]} from second`, value: second[j - 1] }, op: '=', verdict: 'Equal letters extend the diagonal.' }
          : { left: { label: 'Cell above', value: up }, right: { label: 'Cell to the left', value: sideways }, op: up >= sideways ? '>=' : '<', verdict: `The larger value, ${dp[i][j]}, is kept.` },
        snapshot: snap({ cell: [i, j], same }),
      })
    }
  }

  const result = dp[a][b]
  frames.push({
    phase: 'done', activeLine: at('return dp[a][b]'), pythonLine: pyAt('return dp[a][b]'),
    message: `The bottom-right cell holds ${result}, the length of the longest common subsequence.`,
    why: `The loop stops here because every cell from (1, 1) to (${a}, ${b}) has been filled. The bottom-right cell covers both full words, so its value ${result} is the answer.`,
    compare: null,
    snapshot: snap({ cell: [a, b] }),
  })
  return { input: [first, second], result, frames }
}

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = {
  [at('const a = first.length')]: pyAt('a, b = len'),
  [at('dp[i][j] = dp[i - 1][j - 1] + 1')]: pyAt('dp[i][j] = dp[i - 1][j - 1] + 1'),
  [at('dp[i][j] = Math.max(')]: pyAt('dp[i][j] = max('),
  [at('return dp[a][b]')]: pyAt('return dp[a][b]'),
}
