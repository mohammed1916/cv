// Row-by-row construction: each interior entry is the sum of the two entries above it.
export const phases = [
  { id: 'build', label: 'Build rows', description: 'Start each row with 1s at both ends, then fill each interior entry from the row above.' },
  { id: 'done', label: 'Complete', description: 'Return all rows.' },
]

const CODE = [
  'function generate(numRows):',
  '  rows = []',
  '  for r from 0 to numRows - 1:',
  '    row = [1] repeated r + 1 times',
  '    for c from 1 to r - 1:',
  '      row[c] = previous[c-1] + previous[c]',
  '    rows.append(row)',
  '  return rows',
]
const PY = [
  'def generate(num_rows):',
  '    rows = []',
  '    for r in range(num_rows):',
  '        row = [1] * (r + 1)',
  '        for c in range(1, r):',
  '            row[c] = rows[r - 1][c - 1] + rows[r - 1][c]',
  '        rows.append(row)',
  '    return rows',
]

export const code = CODE.map((text, index) => ({ line: index + 1, text }))
export const python = PY.join('\n')
// Pseudocode and Python lines match one to one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }

const L = { init: 2, row: 4, cell: 6, add: 7, ret: 8 }

// Visual limit: 1 to 30 rows.
export function parseInput(text) {
  const n = Number(String(text).trim())
  if (!Number.isInteger(n) || n < 1 || n > 30) throw new Error('Enter one whole number of rows from 1 to 30.')
  return n
}

export function buildTrace(numRows) {
  const frames = []
  const rows = []
  let currentRow = null, current = null, cell = null
  const push = (key, message, extra = {}) => frames.push({
    phase: key === 'ret' ? 'done' : 'build',
    activeLine: L[key],
    pythonLine: L[key],
    message,
    rows: rows.map(row => [...row]),
    currentRow,
    current: current ? [...current] : null,
    cell,
    ...extra,
  })

  push('init', `Build ${numRows} row${numRows === 1 ? '' : 's'}. The list of finished rows starts empty.`, { why: 'Each row can be built from the one above, so the finished rows are kept in a list.', compare: null })
  for (let r = 0; r < numRows; r++) {
    const row = Array(r + 1).fill(1)
    current = row
    currentRow = r
    cell = null
    push('row', `Start row ${r + 1}. Its first and last entries are 1.`, { why: 'Every row begins and ends with 1, so those entries need no sum.', compare: null })
    for (let c = 1; c < r; c++) {
      const above = rows[r - 1]
      row[c] = above[c - 1] + above[c]
      cell = c
      push('cell', `Entry ${c} is ${above[c - 1]} + ${above[c]} = ${row[c]}, the two entries above it.`, { why: 'Each interior entry is the sum of the two entries directly above it.', compare: null })
    }
    rows.push(row)
    current = null
    currentRow = null
    cell = null
    push('add', `Row ${r + 1} is complete: [${row.join(', ')}].`, { why: 'The row is finished, so it joins the list of rows above.', compare: null })
  }

  push('ret', `The triangle has ${numRows} row${numRows === 1 ? '' : 's'}.`, { why: 'Every requested row is built, so the list of rows is the answer.', compare: null })
  return { input: numRows, result: rows, frames }
}
