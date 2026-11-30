// Shell task: a whitespace-separated table is printed with rows and columns swapped.
// Output row c is the c-th field of every input row, joined by single spaces.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the table and count its columns from the first row.' },
  { id: 'pick', label: 'Pick column', description: 'Start collecting the next column, left to right.' },
  { id: 'collect', label: 'Collect cell', description: 'Take this column’s field from the current row and append it.' },
  { id: 'emit', label: 'Print column', description: 'All rows contributed; print the collected cells as one output line.' },
  { id: 'done', label: 'Complete', description: 'Every column has been printed.' },
]

export const VISUAL_ROW_LIMIT = 12
export const VISUAL_COL_LIMIT = 8

// Assumed (unverified against the raw statement): every row has the same number of fields.
export function parseInput(text) {
  const file = String(text ?? '')
  const rows = file.split('\n').map(line => line.trim()).filter(Boolean).map(line => line.split(/\s+/))
  if (rows.length > VISUAL_ROW_LIMIT) throw new Error(`The visual shows at most ${VISUAL_ROW_LIMIT} rows.`)
  if (rows.length > 0) {
    const width = rows[0].length
    if (width > VISUAL_COL_LIMIT) throw new Error(`The visual shows at most ${VISUAL_COL_LIMIT} columns.`)
    if (rows.some(row => row.length !== width)) throw new Error('Every row must have the same number of fields.')
  }
  return file
}

export function buildTrace(file) {
  const rows = file.split('\n').map(line => line.trim()).filter(Boolean).map(line => line.split(/\s+/))
  const frames = []
  const printed = []
  const cells = []
  const push = fields => frames.push({ col: null, row: null, cells: [...cells], printed: [...printed], ...fields })

  if (rows.length === 0) {
    push({ phase: 'init', activeLine: 1, why: 'The file has no rows, so there is no first row to count columns from. Zero columns means zero output lines.', message: 'The file is empty, so there is nothing to print.' })
    push({ phase: 'done', activeLine: 5, why: 'The loop stops here because there are no columns to go through. The output is empty.', message: 'Done. 0 output lines.' })
    return { input: file, result: [], frames }
  }

  const cols = rows[0].length
  push({ phase: 'init', activeLine: 1, why: `The first row has ${cols} field${cols === 1 ? '' : 's'}, so the outer loop runs ${cols} time${cols === 1 ? '' : 's'}. Each run prints one output line.`, message: `${rows.length} row${rows.length === 1 ? '' : 's'} and ${cols} column${cols === 1 ? '' : 's'}. Output will have ${cols} line${cols === 1 ? '' : 's'}.` })

  for (let col = 0; col < cols; col++) {
    cells.length = 0
    push({ phase: 'pick', col, row: null, activeLine: 2, why: `Output line ${col + 1} takes field ${col + 1} from every row. The cells list is cleared so only this column's values are kept.`, message: `Column ${col + 1}: gather field ${col + 1} from each row.` })
    rows.forEach((row, rowIndex) => {
      cells.push(row[col])
      push({ phase: 'collect', col, row: rowIndex, activeLine: 3, why: `Row ${rowIndex + 1} is the next row in the file. Its field ${col + 1} is the value that belongs in output line ${col + 1}, so it joins the cells.`, message: `Row ${rowIndex + 1}, field ${col + 1} = "${row[col]}".` })
    })
    printed.push(cells.join(' '))
    push({ phase: 'emit', col, row: null, activeLine: 4, why: `All ${rows.length} row${rows.length === 1 ? '' : 's'} have given their field ${col + 1}. Joining them with single spaces makes output line ${col + 1}.`, message: `Print "${cells.join(' ')}".` })
  }

  push({ phase: 'done', col: null, row: null, activeLine: 5, why: `The loop stops here because all ${cols} column${cols === 1 ? '' : 's'} have been printed. The transpose is complete.`, message: `Done. ${printed.length} output line${printed.length === 1 ? '' : 's'}.` })
  return { input: file, result: [...printed], frames }
}

export const code = [
  'cols ← number of fields in the first row',
  'FOR col FROM 1 TO cols',
  '  FOR EACH row IN file: APPEND row[col] TO cells',
  '  PRINT join(cells, " ")',
  'END FOR',
]

export const python = `def transpose(text):
    rows = [line.split() for line in text.splitlines() if line.strip()]
    if not rows:
        return []
    cols = len(rows[0])
    result = []
    for col in range(cols):
        cells = []
        for row in rows:
            cells.append(row[col])
        result.append(' '.join(cells))
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 5, 2: 7, 3: 10, 4: 11, 5: 12 }
