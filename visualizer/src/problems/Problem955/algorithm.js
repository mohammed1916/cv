export function parseInput(text) {
  const strs = JSON.parse(text)
  if (!Array.isArray(strs) || strs.length < 1 || strs.length > 10) throw new Error('Enter a JSON array of 1 to 10 strings (visualization cap).')
  if (strs.some(s => typeof s !== 'string' || !/^[a-z]{1,12}$/.test(s))) throw new Error('Each string must be 1 to 12 lowercase letters.')
  if (strs.some(s => s.length !== strs[0].length)) throw new Error('All strings must have the same length.')
  return strs
}

export function buildTrace(strs) {
  const n = strs.length, m = strs[0].length
  const settled = Array(Math.max(0, n - 1)).fill(false)
  const deletedCols = []
  const frames = [{ phase: 'start', activeLine: L('set n to'), pythonLine: 2, col: -1, settled: [...settled], deleted: [], bad: -1, why: 'We go through the columns left to right and repeat one check for each: delete it if an unsettled pair is out of order, otherwise keep it. The loop stops after the last column.', message: 'Rows are compared only through adjacent pairs. A pair is "settled" once an earlier kept column already made the upper row strictly smaller.' }]
  for (let c = 0; c < m; c++) {
    let bad = -1
    for (let i = 0; i < n - 1; i++) if (!settled[i] && strs[i][c] > strs[i + 1][c]) { bad = i; break }
    if (bad >= 0) {
      deletedCols.push(c)
      frames.push({ phase: 'delete', activeLine: L('add 1 to deleted'), pythonLine: 7, col: c, settled: [...settled], deleted: [...deletedCols], bad,
        why: `Column ${c} is tested against the unsettled pairs. Rows ${bad} and ${bad + 1} still tie above it, and this column puts them out of order. The loop skips the rest of this column's work and deletes it.`,
        compare: { left: { label: `Row ${bad} at column ${c}`, value: strs[bad][c] }, right: { label: `Row ${bad + 1} at column ${c}`, value: strs[bad + 1][c] }, op: '>', verdict: 'Out of order, so delete the column.' },
        message: `Column ${c}: rows ${bad} and ${bad + 1} are still tied above it but '${strs[bad][c]}' is greater than '${strs[bad + 1][c]}'. Keeping the column would break the order, so delete it.` })
      continue
    }
    const newly = []
    for (let i = 0; i < n - 1; i++) if (strs[i][c] < strs[i + 1][c] && !settled[i]) { settled[i] = true; newly.push(i) }
    frames.push({ phase: 'keep', activeLine: L('otherwise keep column c'), pythonLine: newly.length ? 11 : 10, col: c, settled: [...settled], deleted: [...deletedCols], bad: -1,
      why: `No unsettled pair is out of order in column ${c}, so keeping it cannot break the order. Any pair that this column strictly orders becomes settled and is never checked again.`, message: `Column ${c} breaks no unsettled pair: keep it.${newly.length ? ` It settles pair(s) ${newly.map(i => `${i}-${i + 1}`).join(', ')}.` : ' No new pair becomes settled.'}` })
  }
  const result = deletedCols.length
  frames.push({ phase: 'done', activeLine: L('return deleted'), pythonLine: 12, col: -1, settled: [...settled], deleted: [...deletedCols], bad: -1, why: `The loop stops here because every column has been checked. The deleted columns are the fewest needed to keep the rows in order.`, message: `Minimum deletions: ${result}.` })
  return { input: [...strs], result, frames }
}

export const code = `minDeletionSize(strs) returns the fewest columns that must be deleted
  set n to the number of strings and m to their length
  mark every adjacent pair as not settled
  set deleted to 0
  for each column c from left to right
    if an unsettled pair is out of order in column c, then
      add 1 to deleted and skip column c
    otherwise keep column c and mark each pair it strictly orders as settled
  return deleted`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def min_deletion_size(strs):
    n, m = len(strs), len(strs[0])
    settled = [False] * (n - 1)
    deleted = 0
    for c in range(m):
        if any(not settled[i] and strs[i][c] > strs[i + 1][c] for i in range(n - 1)):
            deleted += 1
            continue
        for i in range(n - 1):
            if strs[i][c] < strs[i + 1][c]:
                settled[i] = True
    return deleted`
