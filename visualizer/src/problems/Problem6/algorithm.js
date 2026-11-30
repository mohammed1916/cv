// Zigzag Conversion: write each character into the row the zigzag currently visits, then read the rows top to bottom.
export const phases = [
  { id: 'early_return', label: 'Early return', description: 'With one row, or at least as many rows as characters, the zigzag does not change the order.' },
  { id: 'setup', label: 'Set up rows', description: 'Create one empty bucket per row, start at row 0, and move down.' },
  { id: 'place', label: 'Place character', description: 'Append the current character to the bucket of the current row.' },
  { id: 'turn', label: 'Choose direction', description: 'At the top row move down; at the bottom row move up; otherwise keep the direction.' },
  { id: 'advance', label: 'Move row', description: 'Move to the next row in the chosen direction.' },
  { id: 'done', label: 'Join rows', description: 'Concatenate the row buckets from top to bottom.' },
]

// Official constraints: 1 <= s.length <= 1000 with English letters, ',' and '.'; 1 <= numRows <= 1000.
// Visual input format: the string on line 1, numRows on line 2.
export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n')
  const s = (lines[0] ?? '').trim()
  const rowsText = (lines[1] ?? '').trim()
  if (s.length < 1 || s.length > 1000) throw new Error('s must have between 1 and 1000 characters.')
  if (!/^[A-Za-z,.]+$/.test(s)) throw new Error('s may contain only English letters, commas and periods.')
  if (!/^\d+$/.test(rowsText)) throw new Error('Put numRows on the second line as a whole number.')
  const numRows = Number(rowsText)
  if (numRows < 1 || numRows > 1000) throw new Error('numRows must be between 1 and 1000.')
  return { s, numRows }
}

export function buildTrace({ s, numRows }) {
  const input = { s, numRows }
  const n = s.length

  if (numRows === 1 || numRows >= n) {
    const earlyCompare = { left: { label: 'numRows', value: numRows }, right: { label: 'len(s)', value: n }, op: numRows === 1 ? '==' : '>=', verdict: numRows === 1 ? 'One row, so the output equals s.' : 'At least len(s) rows, so the order is unchanged.' }
    const frames = [{ phase: 'early_return', why: 'With one row or enough rows, zigzagging cannot reorder the characters.', compare: earlyCompare, activeLine: 2, row: null, nextRow: null, direction: 0, char: null, charIndex: null,
      placed: 0, rows: [s], output: s, message: numRows === 1
        ? 'numRows is 1, so the zigzag is a single row and the output equals s.'
        : 'numRows is at least len(s), so every character stays in one row in order.' }]
    frames.push({ phase: 'done', why: 'The output is the original string, so it is returned directly.', compare: null, activeLine: 2, row: null, nextRow: null, direction: 0, char: null, charIndex: null,
      placed: 0, rows: [s], output: s, answer: s, message: `Return "${s}".` })
    return { input, result: s, frames, placements: [] }
  }

  const placements = []
  const frames = []
  const rows = Array.from({ length: numRows }, () => '')
  let row = 0
  let step = 1
  const emit = fields => frames.push({ char: null, charIndex: null, row, nextRow: null, direction: step, placed: placements.length,
    rows: [...rows], output: rows.join(''), ...fields })

  emit({ phase: 'setup', activeLine: 3, why: `Creating ${numRows} buckets gives each zigzag row its own place to collect characters.`, message: `Create ${numRows} empty rows. Start at row 0 and move down.` })
  emit({ phase: 'setup', activeLine: 4, why: 'The cursor starts on row 0 with step 1, so the first character lands in the top bucket.', message: 'row = 0 and step = 1: the cursor starts at the top row, moving down.' })

  for (let index = 0; index < n; index++) {
    const char = s[index]
    rows[row] += char
    placements.push({ char, row, col: index })
    emit({ phase: 'place', activeLine: 6, char, charIndex: index,
      why: `Character ${index} is '${char}', and the cursor is on row ${row}, so it joins that bucket.`, message: `Append '${char}' to row ${row}.` })

    let nextStep = step
    if (row === 0) {
      nextStep = 1
      emit({ phase: 'turn', activeLine: 7, char, charIndex: index, direction: nextStep,
        why: `Row ${row} is the top edge, so the step becomes down (+1) after '${char}'.`, message: `Row ${row} is the top, so the direction is down.` })
    } else if (row === numRows - 1) {
      nextStep = -1
      emit({ phase: 'turn', activeLine: 8, char, charIndex: index, direction: nextStep,
        why: `Row ${row} is the bottom edge, so the step flips to up (-1) after '${char}'.`, message: `Row ${row} is the bottom, so the direction turns up.` })
    } else {
      emit({ phase: 'turn', activeLine: 8, char, charIndex: index, direction: nextStep,
        why: `Row ${row} is inside the zigzag, so the step keeps its ${nextStep > 0 ? 'down' : 'up'} direction.`, message: `Row ${row} is between the edges, so the direction stays ${nextStep > 0 ? 'down' : 'up'}.` })
    }
    step = nextStep

    const nextRow = row + step
    emit({ phase: 'advance', activeLine: 9, char, charIndex: index, nextRow,
      why: `Adding the step ${step} moves the cursor from row ${row} to row ${nextRow}.`, message: `Move from row ${row} to row ${nextRow}.` })
    row = nextRow
  }

  const output = rows.join('')
  frames.push({ phase: 'done', why: 'Reading the rows top to bottom gives the zigzag order.', compare: null, activeLine: 10, char: null, charIndex: null, row: null, nextRow: null, direction: step,
    placed: placements.length, rows: [...rows], output, answer: output,
    why: `Joining buckets 0 to ${numRows - 1} in order reproduces the zigzag reading.`, message: `Join the rows from top to bottom: "${output}".` })
  for (const f of frames) {
    if (f.compare === undefined) f.compare = null
    if (f.phase === 'turn') {
      const atTop = f.row === 0
      f.compare = atTop
        ? { left: { label: 'Current row', value: f.row }, right: { label: 'Top row', value: 0 }, op: '==', verdict: 'At the top, so the direction is down.' }
        : f.row === numRows - 1
          ? { left: { label: 'Current row', value: f.row }, right: { label: 'Bottom row', value: numRows - 1 }, op: '==', verdict: 'At the bottom, so the direction turns up.' }
          : { left: { label: 'Current row', value: f.row }, right: { label: 'Bottom row', value: numRows - 1 }, op: '<', verdict: 'Between the edges, so the direction stays.' }
    }
  }
  return { input, result: output, frames, placements }
}

export const code = [
  'FUNCTION convert(s, numRows)',
  '  IF numRows = 1 OR numRows ≥ length(s) THEN RETURN s',
  '  rows ← numRows empty strings',
  '  row ← 0, step ← 1',
  '  FOR EACH char IN s',
  '    APPEND char TO rows[row]',
  '    IF row = 0 THEN step ← 1',
  '    ELSE IF row = numRows − 1 THEN step ← −1',
  '    row ← row + step',
  '  RETURN the rows joined from top to bottom',
]

export const python = `class Solution(object):
    def convert(self, s, numRows):
        if numRows == 1 or numRows >= len(s):
            return s
        rows = [""] * numRows
        row = 0
        step = 1
        for char in s:
            rows[row] += char
            if row == 0:
                step = 1
            elif row == numRows - 1:
                step = -1
            row += step
        return "".join(rows)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 8, 6: 9, 7: 10, 8: 12, 9: 14, 10: 15 }
