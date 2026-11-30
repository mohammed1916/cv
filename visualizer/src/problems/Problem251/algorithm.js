// Iterator over a 2D vector. hasNext() first skips exhausted rows, so it is safe to call
// repeatedly: it reads the position but never consumes a value. next() returns the value
// at the position and then moves past it.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set the position to row 0, column 0.' },
  { id: 'skip', label: 'Skip row', description: 'The current row has no unread values, so move to the next row.' },
  { id: 'check', label: 'hasNext', description: 'Report whether a value is waiting. Nothing is consumed.' },
  { id: 'take', label: 'next', description: 'Return the value at the position and move past it.' },
  { id: 'done', label: 'Complete', description: 'hasNext returned false, so every value has been returned in order.' },
]

// Visual limit: the input is a JSON array whose entries are arrays of numbers. The official
// size and value limits are not enforced here (unverified against a local statement).
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of arrays, for example [[1,2],[3]].')
  }
  if (!Array.isArray(value)) throw new Error('Input must be an array.')
  value.forEach((row, index) => {
    if (!Array.isArray(row) || row.some(item => typeof item !== 'number')) {
      throw new Error(`Row ${index} must be an array of numbers.`)
    }
  })
  return value
}

// The driver calls hasNext twice before each next, to show that a repeated hasNext does not
// consume a value, then calls hasNext once more to see that the iterator is exhausted.
export function buildTrace(vector) {
  const frames = []
  let row = 0
  let col = 0
  const output = []
  const consumed = []
  const push = fields => frames.push({ lastCall: null, lastRead: null, why: null, compare: null, ...fields, row, col, output: [...output], consumed: consumed.map(cell => [...cell]) })

  const advance = () => {
    while (row < vector.length && col === vector[row].length) {
      const finished = row
      const unread = vector[finished].length - col
      row += 1
      col = 0
      push({ phase: 'skip', activeLine: 4,
        why: `Row ${finished} has ${unread} unread value${unread === 1 ? '' : 's'}, so this row is used up and the cursor moves to the next row.`,
        compare: { left: { label: `Unread in row ${finished}`, value: unread }, right: { label: 'Values needed', value: 1 }, op: unread < 1 ? '<' : '>=', verdict: unread < 1 ? 'Nothing left to read, so skip this row.' : 'A value is still waiting, so stay on this row.' },
        message: row < vector.length ? `Row ${finished} has no unread values, so move to row ${row}.` : 'Past the last row.' })
    }
  }
  const hasNext = isRepeat => {
    advance()
    const result = row < vector.length
    push({ phase: 'check', activeLine: 6, lastCall: `hasNext() → ${result}`,
      why: isRepeat
        ? `This hasNext() repeats the check. The position is still [${row}][${col}], so it gives the same answer and consumes nothing.`
        : `hasNext() looks for a waiting value. It skips finished rows first, then checks whether the row cursor is still inside the vector.`,
      compare: { left: { label: 'Row cursor', value: row }, right: { label: 'Row count', value: vector.length }, op: result ? '<' : '>=', verdict: result ? 'The cursor is inside the vector, so a value is waiting.' : 'The cursor is past the last row, so nothing is left.' },
      message: result ? `hasNext() is true: the next unread value is at [${row}][${col}]. Nothing is consumed.` : 'hasNext() is false: every row is used up.' })
    return result
  }
  const next = () => {
    advance()
    const value = vector[row][col]
    consumed.push([row, col])
    col += 1
    output.push(value)
    push({ phase: 'take', activeLine: 8, lastCall: `next() → ${value}`, lastRead: [row, col - 1],
      why: `next() reads the value at [${row}][${col - 1}], which is ${value}. The column then moves forward so this value is not returned again.`,
      message: `next() returns ${value} from [${row}][${col - 1}].` })
    return value
  }

  push({ phase: 'init', activeLine: 2,
    why: 'We do this step and repeat it until hasNext() reports that no unread value is left. Start at row 0, column 0, so the first unread value is the top-left cell.',
    message: 'Start at row 0, column 0.' })
  while (hasNext(false)) {
    hasNext(true)
    next()
  }
  push({ phase: 'done', activeLine: 6, lastCall: 'hasNext() → false',
    why: `The loop stops here because hasNext() returned false: the row cursor reached ${row}, and there are ${vector.length} rows. Every value was returned in order.`,
    compare: { left: { label: 'Row cursor', value: row }, right: { label: 'Row count', value: vector.length }, op: '>=', verdict: 'The cursor is past the last row, so the iterator is exhausted.' },
    message: `Done: the iterator returned [${output.join(', ')}].` })
  return { input: vector, result: output, frames }
}

export const code = [
  'CLASS Vector2D(vector)',
  '  row ← 0, col ← 0',
  '  FUNCTION advance()',
  '    WHILE row < length(vector) AND col = length(vector[row]) DO row ← row + 1, col ← 0',
  '  FUNCTION hasNext()',
  '    advance(); RETURN row < length(vector)',
  '  FUNCTION next()',
  '    advance(); value ← vector[row][col]; col ← col + 1; RETURN value',
]

export const python = `class Vector2D:
    def __init__(self, vector):
        self.vector = vector
        self.row = 0
        self.col = 0
    def _advance(self):
        while self.row < len(self.vector) and self.col == len(self.vector[self.row]):
            self.row += 1
            self.col = 0
    def hasNext(self):
        self._advance()
        return self.row < len(self.vector)
    def next(self):
        self._advance()
        value = self.vector[self.row][self.col]
        self.col += 1
        return value
`

export const pythonLineMap = { 1: 1, 2: 4, 3: 6, 4: 7, 5: 10, 6: 12, 7: 13, 8: 14 }
