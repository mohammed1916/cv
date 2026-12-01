// Count black pixels per row and per column, then count black pixels whose row and column each hold exactly one.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set every row and column count to zero.' },
  { id: 'scan', label: 'Scan cell', description: 'Look at the next cell of the picture during the counting pass.' },
  { id: 'count', label: 'Count black', description: 'This cell is black, so add one to its row count and its column count.' },
  { id: 'count_done', label: 'Counts ready', description: 'Every row and column count is final. The second pass can now judge each pixel.' },
  { id: 'check', label: 'Check cell', description: 'Test whether this cell is black and whether its row and column each have exactly one black pixel.' },
  { id: 'lonely', label: 'Lonely pixel', description: 'The cell is black and alone in its row and column, so it counts.' },
  { id: 'done', label: 'Complete', description: 'Return the number of lonely pixels.' },
]

// Official-style structure: a non-empty rectangle of 'B' and 'W' cells.
export function parseInput(text) {
  let picture
  try {
    picture = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the picture as a JSON array of rows, for example [["B","W"],["W","B"]].')
  }
  if (!Array.isArray(picture) || picture.length === 0) throw new Error('The picture must be a non-empty array of rows.')
  const width = Array.isArray(picture[0]) ? picture[0].length : 0
  if (width === 0) throw new Error('Each row must be a non-empty array.')
  picture.forEach(row => {
    if (!Array.isArray(row) || row.length !== width) throw new Error('Every row must be an array of the same length.')
    row.forEach(cell => {
      if (cell !== 'B' && cell !== 'W') throw new Error('Each cell must be "B" (black) or "W" (white).')
    })
  })
  return picture
}

export function buildTrace(picture) {
  const rows = picture.length
  const cols = picture[0].length
  const rowCount = new Array(rows).fill(0)
  const colCount = new Array(cols).fill(0)
  const frames = []
  const lonelyCells = []
  const push = fields => frames.push({
    picture,
    rowCount: [...rowCount],
    colCount: [...colCount],
    lonelyCells: lonelyCells.map(cell => [...cell]),
    lonely: lonelyCells.length,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, r: null, c: null, pass: 'count', why: `A pixel can only be lonely if we know the totals for its row and column, so the first pass counts everything. The picture has ${rows} rows and ${cols} columns, and all counts start at zero.`, message: `Start with zero counts for ${rows} rows and ${cols} columns.` })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      push({ phase: 'scan', activeLine: 4, r, c, pass: 'count', why: `The counting loop reads [${r}, ${c}]. Only black cells change the counts, so we check the colour first. This cell is ${picture[r][c]}.`, message: `Scan [${r}, ${c}]: ${picture[r][c]}.` })
      if (picture[r][c] === 'B') {
        rowCount[r]++
        colCount[c]++
        push({ phase: 'count', activeLine: 5, r, c, pass: 'count', why: `Black at [${r}, ${c}] adds one to row ${r} and one to column ${c}. Each count now records how many black pixels that line holds so far.`, message: `Black at [${r}, ${c}]: row ${r} now has ${rowCount[r]}, column ${c} now has ${colCount[c]}.` })
      }
    }
  }

  push({ phase: 'count_done', activeLine: 6, r: null, c: null, pass: 'check', why: 'The counting loop stops here because every cell has been read. Each row and column total is final, so the second pass can judge each pixel.', message: 'Counting is complete. Now check each pixel.' })

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const black = picture[r][c] === 'B'
      const alone = black && rowCount[r] === 1 && colCount[c] === 1
      push({ phase: 'check', activeLine: 8, r, c, pass: 'check',
        compare: black ? { left: { label: 'Row count', value: rowCount[r] }, right: { label: 'Needed', value: 1 }, op: rowCount[r] === 1 ? '=' : '≠', verdict: rowCount[r] === 1 ? `The column count ${colCount[c]} decides the rest.` : 'Another black pixel shares this row, so it is not lonely.' } : null,
        why: black
          ? `[${r}, ${c}] is black, so it can be lonely. Its row holds ${rowCount[r]} black pixel${rowCount[r] === 1 ? '' : 's'} and its column holds ${colCount[c]}.`
          : `[${r}, ${c}] is white. A white cell can never be lonely, so the check moves on.`,
        message: `Check [${r}, ${c}]: black=${black}, row count ${rowCount[r]}, column count ${colCount[c]}.` })
      if (alone) {
        lonelyCells.push([r, c])
        push({ phase: 'lonely', activeLine: 9, r, c, pass: 'check', why: `[${r}, ${c}] has row count 1 and column count 1, so it is the only black pixel in both lines. It is counted, and there are now ${lonelyCells.length}.`, message: `[${r}, ${c}] is the only black pixel in its row and column.` })
      }
    }
  }

  const result = lonelyCells.length
  push({ phase: 'done', activeLine: 10, r: null, c: null, pass: 'check', why: `The check loop stops here because every cell has been judged. ${result} lonely pixel${result === 1 ? '' : 's'} were found, and that count is the answer.`, message: `Done. ${result} lonely pixel${result === 1 ? '' : 's'}.` })
  return { input: picture, result, frames }
}

export const code = [
  'FUNCTION countLonelyPixels(picture)',
  '  rowCount ← zeros for each row;  colCount ← zeros for each column',
  '  FOR EACH cell (r, c) IN picture',
  '    IF cell is "B" THEN',
  '      rowCount[r] ← rowCount[r] + 1;  colCount[c] ← colCount[c] + 1',
  '  lonely ← 0',
  '  FOR EACH cell (r, c) IN picture',
  '    IF cell is "B" AND rowCount[r] = 1 AND colCount[c] = 1 THEN',
  '      lonely ← lonely + 1',
  '  RETURN lonely',
]

export const python = `def find_lonely_pixel(picture):
    rows = len(picture)
    cols = len(picture[0])
    row_count = [0] * rows
    col_count = [0] * cols
    for r in range(rows):
        for c in range(cols):
            if picture[r][c] == 'B':
                row_count[r] += 1
                col_count[c] += 1
    lonely = 0
    for r in range(rows):
        for c in range(cols):
            if picture[r][c] == 'B' and row_count[r] == 1 and col_count[c] == 1:
                lonely += 1
    return lonely`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 4, 3: 6, 4: 8, 5: 9, 6: 11, 7: 12, 8: 14, 9: 15, 10: 16 }
