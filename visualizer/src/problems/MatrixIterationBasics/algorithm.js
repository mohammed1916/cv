// Nested-loop traversal of a matrix. Each cell is checked by one condition; matching cells are visited.
// The lesson is the loop shape and the condition, not a LeetCode statement.

export const PATTERNS = {
  full: { label: 'Full matrix', conditionText: 'true', test: () => true },
  upper: { label: 'Upper triangular', conditionText: 'j >= i', test: (i, j) => j >= i },
  lower: { label: 'Lower triangular', conditionText: 'i >= j', test: (i, j) => i >= j },
  diag: { label: 'Main diagonal', conditionText: 'i == j', test: (i, j) => i === j },
  anti: { label: 'Anti diagonal', conditionText: 'i + j == rows - 1', test: (i, j, rows) => i + j === rows - 1 },
}

export const OPS = ['==', '>=', '<=', '>', '<']

// Visual limit: the drawing shows at most 8 rows and 8 columns. The loop logic itself has no such cap.
export const VISUAL_MAX_SIDE = 8

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin the traversal with an empty visit list.' },
  { id: 'row', label: 'Next row', description: 'The outer loop moves to row i.' },
  { id: 'check', label: 'Check cell', description: 'The inner loop tests the condition for cell (i, j). The result is shown as visit or skip.' },
  { id: 'visit', label: 'Visit cell', description: 'The condition held, so the cell is visited and its value is processed.' },
  { id: 'done', label: 'Complete', description: 'Every row has been scanned. The visited values are in visiting order.' },
]

function conditionLabel(spec) {
  if (spec.when) return `${spec.when.a} * i + ${spec.when.b} * j ${spec.when.op} ${spec.when.c}`
  return PATTERNS[spec.pattern].conditionText
}

export function parseInput(text) {
  let spec
  try {
    spec = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON object with "pattern" and "matrix", for example {"pattern":"upper","matrix":[[1,2],[3,4]]}.')
  }
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) throw new Error('Enter a JSON object with "pattern" and "matrix".')
  const pattern = spec.pattern ?? 'upper'
  if (!Object.prototype.hasOwnProperty.call(PATTERNS, pattern)) {
    throw new Error(`Pattern must be one of ${Object.keys(PATTERNS).join(', ')}.`)
  }
  const matrix = spec.matrix
  const width = Array.isArray(matrix) && Array.isArray(matrix[0]) ? matrix[0].length : 0
  if (!Array.isArray(matrix) || matrix.length === 0 || width === 0
    || !matrix.every(row => Array.isArray(row) && row.length === width && row.every(Number.isInteger))) {
    throw new Error('"matrix" must be a non-empty rectangular array of integers.')
  }
  if (matrix.length > VISUAL_MAX_SIDE || width > VISUAL_MAX_SIDE) {
    throw new Error(`Visual limit: at most ${VISUAL_MAX_SIDE} rows and ${VISUAL_MAX_SIDE} columns are drawn.`)
  }
  let when = null
  if (spec.when !== undefined && spec.when !== null) {
    const { a, b, op, c } = spec.when
    if (![a, b, c].every(Number.isInteger) || !OPS.includes(op)) {
      throw new Error(`"when" needs integers a, b, c and an operator from ${OPS.join(' ')}.`)
    }
    when = { a, b, op, c }
  }
  return { pattern, matrix, when }
}

function matchesCell(spec, i, j, rows) {
  if (spec.when) {
    const lhs = spec.when.a * i + spec.when.b * j
    const { op, c } = spec.when
    if (op === '==') return lhs === c
    if (op === '>=') return lhs >= c
    if (op === '<=') return lhs <= c
    if (op === '>') return lhs > c
    return lhs < c
  }
  return PATTERNS[spec.pattern].test(i, j, rows)
}

// The two values the condition compares for cell (i, j), so the comparison strip can show them.
function cellComparison(spec, i, j, rows, hit) {
  const verdict = hit ? 'Holds, so the cell is visited.' : 'Fails, so the cell is skipped.'
  if (spec.when) {
    const { a, b, op, c } = spec.when
    return { left: { label: `${a} * i + ${b} * j`, value: a * i + b * j }, right: { label: 'Target', value: c }, op, verdict }
  }
  if (spec.pattern === 'upper') return { left: { label: 'j', value: j }, right: { label: 'i', value: i }, op: '>=', verdict }
  if (spec.pattern === 'lower') return { left: { label: 'i', value: i }, right: { label: 'j', value: j }, op: '>=', verdict }
  if (spec.pattern === 'diag') return { left: { label: 'i', value: i }, right: { label: 'j', value: j }, op: '==', verdict }
  if (spec.pattern === 'anti') return { left: { label: 'i + j', value: i + j }, right: { label: 'rows − 1', value: rows - 1 }, op: '==', verdict }
  return null
}

export function buildTrace(spec) {
  const { matrix } = spec
  const rows = matrix.length
  const cols = matrix[0].length
  const frames = []
  const visitedKeys = []
  const scannedKeys = []
  const values = []
  const snap = (fields) => frames.push({
    ...fields,
    visited: [...visitedKeys],
    scanned: [...scannedKeys],
    condition: conditionLabel(spec),
    visitedCount: visitedKeys.length,
    scannedCount: scannedKeys.length,
    path: [...values],
  })

  snap({ phase: 'start', activeLine: 1, i: null, j: null, shouldVisit: null, compare: null,
    why: 'Before any cell is read, the visit list is empty and the loops are about to run over every position.',
    message: `Start the ${spec.when ? 'custom-condition' : PATTERNS[spec.pattern].label} traversal of a ${rows}×${cols} matrix. The condition is ${conditionLabel(spec)}.` })

  for (let i = 0; i < rows; i++) {
    snap({ phase: 'row', activeLine: 1, i, j: null, shouldVisit: null, compare: null,
      why: `The outer loop fixes row ${i}, so every column of this row is tested against the condition next.`,
      message: `Row i = ${i}: check columns j = 0 to ${cols - 1}.` })
    for (let j = 0; j < cols; j++) {
      const key = `${i},${j}`
      const hit = matchesCell(spec, i, j, rows)
      scannedKeys.push(key)
      snap({ phase: 'check', activeLine: 3, i, j, shouldVisit: hit,
        compare: cellComparison(spec, i, j, rows, hit),
        why: `The condition decides whether matrix[${i}][${j}] belongs to the pattern, so it is tested at this position.`,
        message: hit ? `Condition ${conditionLabel(spec)} holds at (${i}, ${j}).` : `Skip (${i}, ${j}) because ${conditionLabel(spec)} is false.` })
      if (hit) {
        visitedKeys.push(key)
        values.push(matrix[i][j])
        snap({ phase: 'visit', activeLine: 5, i, j, shouldVisit: true, compare: null,
          why: `The condition held, so matrix[${i}][${j}] = ${matrix[i][j]} is processed and added to the visit order.`,
          message: `Visit (${i}, ${j}) and process matrix[${i}][${j}] = ${matrix[i][j]}.` })
      }
    }
  }

  snap({ phase: 'done', activeLine: 1, i: null, j: null, shouldVisit: null, compare: null,
    why: 'Every row has been scanned, so no further cell can match and the visit order is final.',
    message: `Traversal complete. Visited ${values.length} cells, in visiting order.` })
  return { input: spec, result: [...values], frames }
}

export const code = [
  'FOR i ← 0 TO rows − 1',         // 1
  '  FOR j ← 0 TO cols − 1',       // 2
  '    IF condition(i, j) THEN',   // 3
  '      visit(i, j)',             // 4
  '      process matrix[i][j]',    // 5
]

export const python = `def traverse(matrix, pattern='upper', when=None):
    import operator
    ops = {'==': operator.eq, '>=': operator.ge, '<=': operator.le,
           '>': operator.gt, '<': operator.lt}
    rows, cols = len(matrix), len(matrix[0])
    values = []
    for i in range(rows):
        for j in range(cols):
            if when is not None:
                a, b, op, c = when
                hit = ops[op](a * i + b * j, c)
            else:
                hit = (pattern == 'full'
                       or (pattern == 'upper' and j >= i)
                       or (pattern == 'lower' and i >= j)
                       or (pattern == 'diag' and i == j)
                       or (pattern == 'anti' and i + j == rows - 1))
            if hit:
                values.append(matrix[i][j])
    return values`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 7, 2: 8, 3: 18, 4: 19, 5: 19 }
