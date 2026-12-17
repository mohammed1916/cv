export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object.')
  const { grid } = data
  const ok = Array.isArray(grid) && grid.length >= 1 && grid.length <= 10 &&
    grid.every(row => Array.isArray(row) && row.length >= 1 && row.length <= 10 && row.length === grid[0].length && row.every(v => v === 0 || v === 1))
  if (!ok) throw new Error('grid: use a rectangular matrix of 1-10 rows and columns containing only 0 and 1.')
  return { grid }
}

const rowValue = row => row.reduce((value, bit) => value * 2 + bit, 0)

// A leading 1 is worth more than every lower bit combined, so fix column 0 by flipping rows first,
// then each later column independently keeps whichever orientation has more ones.
export function buildTrace({ grid }) {
  const a = grid.map(r => [...r])
  const cols = a[0].length
  const rows = a.length
  const score = () => a.reduce((sum, row) => sum + rowValue(row), 0)
  const rowTable = () => a.map((row, r) => [`row ${r}`, row.join(''), rowValue(row)])
  const weights = Array.from({ length: cols }, (_, c) => 2 ** (cols - 1 - c))
  const make = (extra) => ({
    sequence: grid,
    index: -1,
    matrix: a.map(r => [...r]),
    matrixLabel: `Working grid (column weights ${weights.join(', ')})`,
    table: rowTable(),
    tableHeaders: ['Row', 'Bits', 'Binary value'],
    tableCaption: 'Row values read as binary numbers',
    ...extra,
  })
  const frames = [{ ...make({ metrics: { score: score() } }), phase: 'start', activeLine: 1, message: 'Each row is a binary number. Flipping a row or column toggles its bits; maximize the sum of the row values.' }]
  for (let r = 0; r < rows; r++) {
    const flipped = a[r][0] === 0
    if (flipped) a[r] = a[r].map(v => 1 - v)
    frames.push({
      ...make({ cell: [r, 0], metrics: { row: r, flippedRow: flipped, score: score() } }),
      phase: 'update', activeLine: flipped ? 3 : 2,
      message: flipped
        ? `Row ${r} started with 0, so flip the whole row. A leading 1 (weight ${weights[0]}) outweighs all lower bits combined.`
        : `Row ${r} already starts with 1; keep it.`,
    })
  }
  for (let c = 1; c < cols; c++) {
    const ones = a.filter(row => row[c]).length
    const flipped = ones < rows - ones
    if (flipped) for (const row of a) row[c] = 1 - row[c]
    const after = flipped ? rows - ones : ones
    frames.push({
      ...make({
        cell: [0, c],
        outputMatrix: [[ones, rows - ones], [after, rows - after]],
        outputMatrixLabel: `Column ${c}: ones before / zeros before, then ones after / zeros after (weight ${weights[c]})`,
        outputCell: [1, 0],
        metrics: { column: c, onesBefore: ones, zerosBefore: rows - ones, flippedColumn: flipped, score: score() },
      }),
      phase: 'update', activeLine: flipped ? 7 : 6,
      message: flipped
        ? `Column ${c} has ${ones} ones and ${rows - ones} zeros, so flip it to get ${after} ones. Column 0 is untouched so leading ones stay.`
        : `Column ${c} has ${ones} ones against ${rows - ones} zeros; keep it as is.`,
    })
  }
  const result = score()
  frames.push({ ...frames.at(-1), phase: 'done', activeLine: 9, result, metrics: { score: result }, message: `Return ${result}, the maximum possible sum of the binary rows.` })
  return { input: { grid }, result, frames }
}

export const phases = [
  { id: 'start', label: 'Set up', description: 'Treat every row as a binary number; the left column carries the highest weight.' },
  { id: 'inspect', label: 'Decide', description: 'A leading one outweighs every lower bit combined. Fix row leaders first, then maximize each column independently.' },
  { id: 'update', label: 'Flip', description: 'Flip rows whose first bit is 0, then flip each later column that has more zeros than ones.' },
  { id: 'done', label: 'Return', description: 'Return the sum of the row values.' },
]

export const code = `const a = grid.map(r => [...r])
for (const row of a) {
  if (row[0] === 0) for (let c = 0; c < row.length; c++) row[c] ^= 1
}
for (let c = 1; c < a[0].length; c++) {
  const ones = a.filter(row => row[c]).length
  if (ones * 2 < a.length) for (const row of a) row[c] ^= 1
}
return a.reduce((sum, row) => sum + parseInt(row.join(''), 2), 0)`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def solve(grid):
    a = [row[:] for row in grid]
    for row in a:
        if row[0] == 0:
            row[:] = [1 - bit for bit in row]
    for col in range(1, len(a[0])):
        if sum(row[col] for row in a) * 2 < len(a):
            for row in a:
                row[col] ^= 1
    return sum(int(''.join(map(str, row)), 2) for row in a)`
