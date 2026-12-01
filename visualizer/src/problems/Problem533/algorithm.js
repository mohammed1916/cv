// Count black pixels per row and column. A black pixel is lonely when its row and column each have exactly N black
// pixels AND every row that has a black pixel in its column is identical to its own row.
export const phases = [
  { id: 'init', label: 'Start', description: 'Read the picture and the target N. Counts and row texts are built next.' },
  { id: 'count', label: 'Count rows and columns', description: 'Count the black pixels in every row and every column.' },
  { id: 'keys', label: 'Row texts', description: 'Keep each row as text, so two rows can be compared exactly.' },
  { id: 'scan', label: 'Scan black pixel', description: 'Take the next black pixel and check it.' },
  { id: 'check', label: 'Count test', description: 'Both its row and its column must hold exactly N black pixels.' },
  { id: 'identical', label: 'Identical rows test', description: 'Every row with a black pixel in this column must equal this pixel\'s row.' },
  { id: 'lonely', label: 'Lonely pixel', description: 'The pixel passes both tests, so it counts.' },
  { id: 'done', label: 'Complete', description: 'Return the number of lonely pixels for this N.' },
]

// Structure: a non-empty rectangle of 'B'/'W' cells and an integer target N >= 1. Official numeric bounds are not verified here.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"picture":[["B","W"]],"N":1}.')
  }
  if (!data || !Array.isArray(data.picture) || data.picture.length === 0) throw new Error('"picture" must be a non-empty array of rows.')
  if (!Number.isInteger(data.N) || data.N < 1) throw new Error('"N" must be a positive integer.')
  const width = Array.isArray(data.picture[0]) ? data.picture[0].length : 0
  if (width === 0) throw new Error('Each row must be a non-empty array.')
  data.picture.forEach(row => {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must be an array of the same length.')
    row.forEach(cell => {
      if (cell !== 'B' && cell !== 'W') throw new Error('Each cell must be "B" (black) or "W" (white).')
    })
  })
  return { picture: data.picture, N: data.N }
}

export function buildTrace({ picture, N }) {
  const rows = picture.length
  const cols = picture[0].length
  const rowCount = new Array(rows).fill(0)
  const colCount = new Array(cols).fill(0)
  const rowKeys = picture.map(row => row.join(''))
  const frames = []
  const lonelyCells = []
  const push = fields => frames.push({
    picture,
    N,
    rowCount: [...rowCount],
    colCount: [...colCount],
    rowKeys,
    lonelyCells: lonelyCells.map(cell => [...cell]),
    lonely: lonelyCells.length,
    r: null,
    c: null,
    matchRows: [],
    identical: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 1, why: 'We check each black pixel and repeat until every cell has been scanned. This first frame only fixes the target N and the empty counts.', message: `Find black pixels whose row and column each hold exactly ${N} black pixels, with identical rows in their column.` })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (picture[r][c] === 'B') {
        rowCount[r]++
        colCount[c]++
      }
    }
  }
  push({ phase: 'count', activeLine: 2, why: `A black cell adds one to its row and one to its column. The totals are rows ${rowCount.join(', ')} and columns ${colCount.join(', ')}, and every later test compares against them.`, message: `Counted black pixels: row counts ${rowCount.join(', ')}; column counts ${colCount.join(', ')}.` })
  push({ phase: 'keys', activeLine: 3, why: `Two rows can match only if their text matches exactly, so row 0 becomes "${rowKeys[0]}" and the other rows are joined the same way.`, message: 'Each row is kept as text, so identical rows can be compared directly.' })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (picture[r][c] !== 'B') continue
      push({ phase: 'scan', activeLine: 5, r, c, why: `We take black pixel [${r}, ${c}] in scan order. Only black cells can be lonely, so white cells are skipped without a frame.`, message: `Black pixel [${r}, ${c}].` })
      const countsMatch = rowCount[r] === N && colCount[c] === N
      push({ phase: 'check', activeLine: 6, r, c, why: `A lonely pixel needs its row and its column to each hold exactly N black cells. Row ${r} is compared with N first, then column ${c}.`,
        compare: { left: { label: `Row ${r} black count`, value: rowCount[r] }, right: { label: 'N', value: N }, op: rowCount[r] === N ? '=' : '≠', verdict: rowCount[r] === N ? 'The row test passes, so the column is checked next.' : 'The row test fails, so this pixel is skipped.' }, message: `Row ${r} has ${rowCount[r]} black, column ${c} has ${colCount[c]}; N = ${N}. ${countsMatch ? 'Both match.' : 'Not both equal to N, so it is not lonely.'}` })
      if (!countsMatch) continue
      const matchRows = []
      for (let other = 0; other < rows; other++) {
        if (picture[other][c] === 'B') matchRows.push(other)
      }
      const identical = matchRows.every(other => rowKeys[other] === rowKeys[r])
      push({ phase: 'identical', activeLine: 7, r, c, matchRows, identical,
        why: `Every row with a black cell in column ${c} must equal row ${r} exactly. The rows ${matchRows.join(', ')} are checked against row ${r}'s text.`,
        compare: { left: { label: 'Rows equal to row ' + r, value: matchRows.filter(other => rowKeys[other] === rowKeys[r]).length }, right: { label: 'Black rows in column ' + c, value: matchRows.length }, op: identical ? '=' : '≠', verdict: identical ? 'All match, so the pixel is lonely.' : 'At least one differs, so the pixel is not lonely.' }, message: `Rows with a black pixel in column ${c}: ${matchRows.join(', ')}. ${identical ? 'All equal row ' + r + '.' : 'At least one differs from row ' + r + '.'}` })
      if (identical) {
        lonelyCells.push([r, c])
        push({ phase: 'lonely', activeLine: 7, r, c, matchRows, identical, why: `Both tests passed for [${r}, ${c}], so it counts. The running lonely total is now ${lonelyCells.length}.`, message: `[${r}, ${c}] is lonely.` })
      }
    }
  }

  const result = lonelyCells.length
  push({ phase: 'done', activeLine: 8, why: `The loop stops here because every cell has been scanned. The pixels that passed both tests give the answer ${result}.`, message: `Done. ${result} lonely pixel${result === 1 ? '' : 's'} for N = ${N}.` })
  return { input: { picture, N }, result, frames }
}

export const code = [
  'FUNCTION countLonelyPixelII(picture, N)',
  '  rowCount[r] ← black cells in row r;  colCount[c] ← black cells in column c',
  '  rowKey[r] ← the text of row r',
  '  lonely ← 0',
  '  FOR EACH black cell (r, c) IN picture',
  '    IF rowCount[r] = N AND colCount[c] = N THEN',
  '      IF every black row in column c has rowKey equal to rowKey[r] THEN lonely ← lonely + 1',
  '  RETURN lonely',
]

export const python = `def find_lonely_pixel_ii(picture, n):
    rows = len(picture)
    cols = len(picture[0])
    row_count = [row.count('B') for row in picture]
    col_count = [sum(1 for r in range(rows) if picture[r][c] == 'B') for c in range(cols)]
    lonely = 0
    for r in range(rows):
        for c in range(cols):
            if picture[r][c] != 'B':
                continue
            if row_count[r] == n and col_count[c] == n:
                if all(picture[o] == picture[r] for o in range(rows) if picture[o][c] == 'B'):
                    lonely += 1
    return lonely`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 4, 3: 4, 4: 6, 5: 9, 6: 10, 7: 11, 8: 13 }
