// Best meeting point: rows and columns are independent Manhattan terms, and the sum of
// absolute deviations for each is minimised at the median. So take the median row and the
// median column of the homes.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with empty row and column lists for the homes.' },
  { id: 'scan', label: 'Scan cells', description: 'Visit each cell. Every home (1) adds its row to one list and its column to the other.' },
  { id: 'sort', label: 'Sort', description: 'Sort both lists so the middle entries are the medians.' },
  { id: 'median', label: 'Median point', description: 'The median row and median column form the meeting point.' },
  { id: 'sum_rows', label: 'Row distances', description: 'Add the row distance from every home to the meeting row.' },
  { id: 'sum_cols', label: 'Column distances', description: 'Add the column distance from every home to the meeting column.' },
  { id: 'done', label: 'Complete', description: 'Return the total distance.' },
]

// Input: a rectangular grid of 0 and 1, or a wrapped [grid] as in the authored presets.
// The exact official numeric bounds are not verified locally; the parser only checks shape and values.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the grid as a JSON array of rows, for example [[1,0,0],[0,0,1]].')
  }
  const grid = Array.isArray(value) && value.length === 1 && Array.isArray(value[0]) && Array.isArray(value[0][0]) ? value[0] : value
  if (!Array.isArray(grid) || grid.length === 0) throw new Error('The grid must be a non-empty array of rows.')
  if (!grid.every(row => Array.isArray(row))) throw new Error('Every row must be an array.')
  const width = grid[0].length
  if (width === 0) throw new Error('Rows must not be empty.')
  if (!grid.every(row => row.length === width)) throw new Error('All rows must have the same length.')
  if (!grid.every(row => row.every(cell => cell === 0 || cell === 1))) throw new Error('Cells must be 0 (empty) or 1 (home).')
  return grid
}

function copyGrid(grid) {
  return grid.map(row => [...row])
}

export function buildTrace(grid) {
  const frames = []
  const rows = []
  const cols = []
  const homes = []
  let pointer = null
  const snap = fields => ({
    grid: copyGrid(grid),
    pointer,
    homes: homes.map(([r, c]) => [r, c]),
    rows: [...rows],
    cols: [...cols],
    meet: null,
    total: 0,
    term: null,
    ...fields,
  })

  frames.push(snap({ phase: 'init', activeLine: 2, compare: null,
    why: 'We scan every cell and repeat until the whole grid is read, then use the middle row and middle column of the homes. Here both lists are still empty because no cell has been read.',
    message: 'Empty row and column lists for the homes.' }))

  grid.forEach((line, r) => line.forEach((cell, c) => {
    pointer = [r, c]
    const isHome = cell === 1
    frames.push(snap({ phase: 'scan', activeLine: 4,
      why: isHome
        ? `Cell (${r}, ${c}) holds a 1, so it is a home. Its row ${r} goes into the row list and its column ${c} goes into the column list.`
        : `Cell (${r}, ${c}) holds a 0, so it is empty and adds nothing to either list.`,
      compare: { left: { label: 'Cell value', value: cell }, right: { label: 'Home mark', value: 1 }, op: isHome ? '=' : '!=', verdict: isHome ? 'Equal to 1, so this cell is a home.' : 'Not 1, so this cell is skipped.' },
      message: isHome ? `Home at (${r}, ${c}): record its row ${r} and column ${c}.` : `Cell (${r}, ${c}) is empty.` }))
    if (cell === 1) {
      rows.push(r)
      cols.push(c)
      homes.push([r, c])
    }
  }))
  pointer = null

  if (rows.length === 0) {
    frames.push(snap({ phase: 'done', activeLine: 5, compare: { left: { label: 'Homes found', value: 0 }, right: { label: 'Needed', value: 1 }, op: '<', verdict: 'No homes, so the algorithm returns 0 here.' },
      why: 'The method stops here and returns 0 because the grid has no homes, so there is no distance to add.',
      message: 'No homes, so the total distance is 0.' }))
    return { input: grid, result: 0, frames }
  }

  rows.sort((a, b) => a - b)
  cols.sort((a, b) => a - b)
  frames.push(snap({ phase: 'sort', activeLine: 6, compare: null,
    why: `Sorting puts the row values in order, so the middle one is the median. Rows are now [${rows.join(', ')}] and columns [${cols.join(', ')}].`,
    message: `Sorted rows [${rows.join(', ')}] and columns [${cols.join(', ')}].` }))

  const meetRow = rows[Math.floor(rows.length / 2)]
  const meetCol = cols[Math.floor(cols.length / 2)]
  const meet = [meetRow, meetCol]
  frames.push(snap({ phase: 'median', activeLine: 7, meet, compare: null,
    why: `With ${rows.length} home${rows.length === 1 ? '' : 's'}, the middle index is ${Math.floor(rows.length / 2)}. That gives row ${meetRow} and column ${meetCol} as the meeting point.`,
    message: `Median row ${meetRow}, median column ${meetCol}: meeting point (${meetRow}, ${meetCol}).` }))

  let total = 0
  for (const r of rows) {
    const distance = Math.abs(r - meetRow)
    total += distance
    frames.push(snap({ phase: 'sum_rows', activeLine: 9, meet, total, term: { axis: 'row', value: r, distance },
      why: `Each home's row adds its distance to the meeting row. Row ${r} is ${distance} away from row ${meetRow}, so the running total becomes ${total}.`,
      compare: { left: { label: 'Home row', value: r }, right: { label: 'Meeting row', value: meetRow }, op: r === meetRow ? '=' : r > meetRow ? '>' : '<', verdict: `Distance |${r} - ${meetRow}| = ${distance}.` },
      message: `Row ${r} is ${distance} from row ${meetRow}. Running total ${total}.` }))
  }
  for (const c of cols) {
    const distance = Math.abs(c - meetCol)
    total += distance
    frames.push(snap({ phase: 'sum_cols', activeLine: 10, meet, total, term: { axis: 'col', value: c, distance },
      why: `Each home's column adds its distance to the meeting column. Column ${c} is ${distance} away from column ${meetCol}, so the running total becomes ${total}.`,
      compare: { left: { label: 'Home column', value: c }, right: { label: 'Meeting column', value: meetCol }, op: c === meetCol ? '=' : c > meetCol ? '>' : '<', verdict: `Distance |${c} - ${meetCol}| = ${distance}.` },
      message: `Column ${c} is ${distance} from column ${meetCol}. Running total ${total}.` }))
  }

  frames.push(snap({ phase: 'done', activeLine: 11, meet, total, compare: null,
    why: `The method stops here and returns ${total}, because every row and column distance has been added and no term is left.`,
    message: `Done. Minimum total distance ${total}.` }))
  return { input: grid, result: total, frames }
}

export const code = [
  'FUNCTION minTotalDistance(grid)',
  '  rows ← empty list; cols ← empty list',
  '  FOR EACH cell (r, c) IN grid',
  '    IF cell = 1 THEN APPEND r TO rows; APPEND c TO cols',
  '  IF rows is empty THEN RETURN 0',
  '  SORT rows; SORT cols',
  '  meetRow ← rows[len(rows) div 2]; meetCol ← cols[len(cols) div 2]',
  '  total ← 0',
  '  FOR EACH r IN rows: total ← total + |r − meetRow|',
  '  FOR EACH c IN cols: total ← total + |c − meetCol|',
  '  RETURN total',
]

export const python = `def min_total_distance(grid):
    rows, cols = [], []
    for r, line in enumerate(grid):
        for c, cell in enumerate(line):
            if cell == 1:
                rows.append(r)
                cols.append(c)
    if not rows:
        return 0
    rows.sort()
    cols.sort()
    meet_row = rows[len(rows) // 2]
    meet_col = cols[len(cols) // 2]
    total = 0
    for r in rows:
        total += abs(r - meet_row)
    for c in cols:
        total += abs(c - meet_col)
    return total`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 8, 6: 10, 7: 12, 8: 14, 9: 15, 10: 17, 11: 19 }
