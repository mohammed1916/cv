export function parseInput(text) {
  const strs = JSON.parse(text)
  if (!Array.isArray(strs) || strs.length < 1 || strs.length > 6) throw new Error('Use 1 to 6 strings.')
  const width = strs[0]?.length ?? 0
  if (width < 1 || width > 10 || strs.some(s => typeof s !== 'string' || s.length !== width || !/^[a-z]+$/.test(s))) {
    throw new Error('All strings have the same length, 1 to 10 lowercase letters.')
  }
  return strs
}

export function buildTrace(strs) {
  const cols = strs[0].length
  // dp[j]: the most columns that can be kept with column j as the last one kept.
  const dp = Array(cols).fill(1)
  const from = Array(cols).fill(-1)
  const frames = [{ phase: 'start', activeLine: L('for each column j, set dp'), pythonLine: 3, column: null, dp: [...dp], from: null, message: 'Each column alone is a valid choice. Look for longer chains of columns that stay sorted in every row.', why: `We check each column and repeat until the last column is read. Every one of the ${cols} columns starts with a chain of length 1, so the best so far is 1.` }]
  for (let j = 0; j < cols; j++) {
    for (let i = 0; i < j; i++) {
      if (strs.every(row => row[i] <= row[j]) && dp[i] + 1 > dp[j]) {
        dp[j] = dp[i] + 1
        from[j] = i
      }
    }
    frames.push({ phase: 'fill', activeLine: L('set dp[j] to dp[i] plus 1'), pythonLine: from[j] === -1 ? 5 : 7, column: j, dp: [...dp], from: from[j], message: from[j] === -1 ? `Column ${j} starts a new chain of length 1.` : `Column ${j} extends the chain ending at column ${from[j]} to length ${dp[j]}.`,
      why: from[j] === -1 ? `No earlier column j can sit before column ${j} with every row still sorted, so column ${j} keeps dp = 1.` : `Column ${j} can follow column ${from[j]} because every row is sorted across those two columns, so the chain grows to ${dp[j]}.`,
      compare: from[j] === -1 ? null : { left: { label: `Chain through column ${from[j]}`, value: dp[from[j]] + 1 }, right: { label: 'Chain of column j alone', value: 1 }, op: '>', verdict: 'Longer, so column j takes this chain.' } })
  }
  let best = 0
  for (let j = 1; j < cols; j++) if (dp[j] > dp[best]) best = j
  const result = cols - dp[best]
  frames.push({ phase: 'done', activeLine: L('return cols minus'), pythonLine: 8, column: best, dp: [...dp], from: null, message: `Keep ${dp[best]} columns and delete ${result}.`, why: `The loop stops here because every column has been tried as the last kept column. The longest chain keeps ${dp[best]} columns, so ${cols} minus ${dp[best]} columns are deleted.` })
  return { input: strs, cols, result, frames }
}

export const code = `minDeletionSize(strs) returns the fewest columns to delete
  set cols to the number of columns
  for each column j, set dp[j] to 1 (a chain of just column j)
  for each column j from left to right
    for each column i before j
      if every row has row[i] at most row[j], and dp[i] plus 1 is more than dp[j], then
        set dp[j] to dp[i] plus 1
  return cols minus the largest value in dp`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def min_deletion_size(strs):
    cols = len(strs[0])
    dp = [1] * cols
    for j in range(cols):
        for i in range(j):
            if all(row[i] <= row[j] for row in strs):
                dp[j] = max(dp[j], dp[i] + 1)
    return cols - max(dp)`
