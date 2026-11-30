// Shrinking boundaries: visit the top row, the right column, the bottom row and the left column in turn,
// moving each boundary inward after its side is done. The guards before the bottom and left sides stop
// a single remaining row or column from being visited twice.

export const phases = [
  { id: 'empty', label: 'Empty', description: 'An empty matrix has nothing to visit.' },
  { id: 'init', label: 'Boundaries', description: 'Set top, bottom, left and right to the outer edges.' },
  { id: 'check_while', label: 'Region left?', description: 'Continue while the unvisited region still has a row and a column.' },
  { id: 'visit_top', label: 'Top row', description: 'Visit the top row from left to right.' },
  { id: 'shrink_top', label: 'Top moves in', description: 'The top row is done, so move the top boundary down.' },
  { id: 'visit_right', label: 'Right column', description: 'Visit the right column from top to bottom.' },
  { id: 'shrink_right', label: 'Right moves in', description: 'The right column is done, so move the right boundary left.' },
  { id: 'check_bottom', label: 'Rows remain?', description: 'Visit the bottom row only if a row is still unvisited.' },
  { id: 'visit_bottom', label: 'Bottom row', description: 'Visit the bottom row from right to left.' },
  { id: 'shrink_bottom', label: 'Bottom moves in', description: 'The bottom row is done, so move the bottom boundary up.' },
  { id: 'check_left', label: 'Columns remain?', description: 'Visit the left column only if a column is still unvisited.' },
  { id: 'visit_left', label: 'Left column', description: 'Visit the left column from bottom to top.' },
  { id: 'shrink_left', label: 'Left moves in', description: 'The left column is done, so move the left boundary right.' },
  { id: 'done', label: 'Complete', description: 'Return every value in spiral order.' },
]

// Official constraints: 1 <= m, n <= 10 and -100 <= matrix[i][j] <= 100. The matrix must be rectangular.
export function parseInput(text) {
  let matrix
  try {
    matrix = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of rows, for example [[1, 2], [3, 4]].')
  }
  if (!Array.isArray(matrix) || !matrix.every(row => Array.isArray(row))) throw new Error('matrix must be a 2D array.')
  if (matrix.length === 0) return matrix
  const width = matrix[0].length
  if (!matrix.every(row => row.length === width)) throw new Error('Every row must have the same length.')
  if (matrix.length > 10 || width > 10) throw new Error('The official limit is 10 rows and 10 columns.')
  if (!matrix.flat().every(value => Number.isInteger(value) && value >= -100 && value <= 100)) {
    throw new Error('Every value must be an integer from -100 to 100.')
  }
  return matrix
}

export function buildTrace(matrix) {
  const frames = []
  const visited = [] // [row, col] pairs in visiting order
  const values = () => visited.map(([row, col]) => matrix[row][col])
  let top = 0
  let bottom = matrix.length - 1
  let left = 0
  let right = matrix.length === 0 ? -1 : matrix[0].length - 1

  // One plain reason per phase; compare is set only on frames that check two boundary values.
  const WHY = {
    empty: 'With no cells, the spiral has nothing to add to the result.',
    init: 'Four boundaries mark the unvisited region, starting at the outer edges.',
    check_while: 'The spiral continues only while the boundaries still enclose at least one cell.',
    visit_top: 'The top boundary row is the next unvisited edge, read left to right.',
    shrink_top: 'Removing the top row means its boundary moves one row inward.',
    visit_right: 'The right boundary column is the next unvisited edge, read top to bottom.',
    shrink_right: 'Removing the right column means its boundary moves one column inward.',
    check_bottom: 'A bottom row is visited only when the top boundary has not passed it.',
    visit_bottom: 'The bottom boundary row is read right to left to keep the spiral order.',
    shrink_bottom: 'Removing the bottom row means its boundary moves one row inward.',
    check_left: 'A left column is visited only when the right boundary has not passed it.',
    visit_left: 'The left boundary column is read bottom to top to finish the ring.',
    shrink_left: 'Removing the left column means its boundary moves one column inward.',
    done: 'Every cell has been visited once, so the spiral order is complete.',
  }
  const push = fields => frames.push({
    compare: null,
    ...fields,
    why: fields.why ?? WHY[fields.phase] ?? '',
    top, bottom, left, right,
    visited: visited.map(cell => [...cell]),
    result: values(),
  })

  if (matrix.length === 0 || matrix[0].length === 0) {
    push({ phase: 'empty', activeLine: 2, cell: null, skipped: false, message: 'Empty matrix. Return [].' })
    push({ phase: 'done', activeLine: 11, cell: null, skipped: false, message: 'Done. 0 values.' })
    return { input: matrix, result: [], frames }
  }

  push({ phase: 'init', activeLine: 3, cell: null, skipped: false, why: `The matrix is ${matrix.length} rows by ${matrix[0].length} columns, so the outer boundaries are rows 0 to ${bottom} and columns 0 to ${right}.`, message: `Boundaries: top ${top}, bottom ${bottom}, left ${left}, right ${right}.` })

  while (true) {
    const more = top <= bottom && left <= right
    push({ phase: 'check_while', activeLine: 4, cell: null, skipped: false, compare: { left: { label: 'top', value: top }, right: { label: 'bottom', value: bottom }, op: '<=', verdict: more ? 'Rows remain, so the loop continues.' : 'No rows remain, so the loop stops.' }, message: more ? 'The region still has a row and a column.' : 'The region is empty, so the spiral is finished.' })
    if (!more) break

    for (let col = left; col <= right; col++) {
      visited.push([top, col])
      push({ phase: 'visit_top', activeLine: 5, cell: [top, col], skipped: false, why: `Row ${top} is still unvisited, so its cell at column ${col} is the next value in spiral order.`, message: `Visit (${top}, ${col}) on the top row.` })
    }
    top += 1
    push({ phase: 'shrink_top', activeLine: 6, cell: null, skipped: false, why: `Row ${top - 1} is finished, so the top boundary moves down to row ${top}.`, message: `top moves to ${top}.` })

    for (let row = top; row <= bottom; row++) {
      visited.push([row, right])
      push({ phase: 'visit_right', activeLine: 7, cell: [row, right], skipped: false, why: `Column ${right} still has unvisited rows, so row ${row} of that column is next.`, message: `Visit (${row}, ${right}) on the right column.` })
    }
    right -= 1
    push({ phase: 'shrink_right', activeLine: 8, cell: null, skipped: false, why: `Column ${right + 1} is finished, so the right boundary moves to column ${right}.`, message: `right moves to ${right}.` })

    const bottomRemains = top <= bottom
    push({ phase: 'check_bottom', activeLine: 9, cell: null, skipped: !bottomRemains, compare: { left: { label: 'top', value: top }, right: { label: 'bottom', value: bottom }, op: '<=', verdict: bottomRemains ? 'A bottom row remains.' : 'The bottom row was already visited.' }, message: bottomRemains ? `top ${top} <= bottom ${bottom}, so visit the bottom row.` : `top ${top} > bottom ${bottom}, so the bottom row was already visited.` })
    if (bottomRemains) {
      for (let col = right; col >= left; col--) {
        visited.push([bottom, col])
        push({ phase: 'visit_bottom', activeLine: 9, cell: [bottom, col], skipped: false, why: `Row ${bottom} is unvisited, so its cell at column ${col} is read from right to left.`, message: `Visit (${bottom}, ${col}) on the bottom row.` })
      }
      bottom -= 1
      push({ phase: 'shrink_bottom', activeLine: 9, cell: null, skipped: false, why: `Row ${bottom + 1} is finished, so the bottom boundary moves up to row ${bottom}.`, message: `bottom moves to ${bottom}.` })
    }

    const leftRemains = left <= right
    push({ phase: 'check_left', activeLine: 10, cell: null, skipped: !leftRemains, compare: { left: { label: 'left', value: left }, right: { label: 'right', value: right }, op: '<=', verdict: leftRemains ? 'A left column remains.' : 'The left column was already visited.' }, message: leftRemains ? `left ${left} <= right ${right}, so visit the left column.` : `left ${left} > right ${right}, so the left column was already visited.` })
    if (leftRemains) {
      for (let row = bottom; row >= top; row--) {
        visited.push([row, left])
        push({ phase: 'visit_left', activeLine: 10, cell: [row, left], skipped: false, why: `Column ${left} is unvisited between rows ${top} and ${bottom}, so row ${row} is next, read bottom to top.`, message: `Visit (${row}, ${left}) on the left column.` })
      }
      left += 1
      push({ phase: 'shrink_left', activeLine: 10, cell: null, skipped: false, why: `Column ${left - 1} is finished, so the left boundary moves to column ${left}.`, message: `left moves to ${left}.` })
    }
  }

  push({ phase: 'done', activeLine: 11, cell: null, skipped: false, why: `All ${matrix.length * matrix[0].length} cells were visited once, so the ${visited.length} collected values are the full spiral.`, message: `Done. ${visited.length} values in spiral order.` })
  return { input: matrix, result: values(), frames }
}

export const code = [
  'FUNCTION spiralOrder(matrix)',
  '  IF matrix is empty THEN RETURN []',
  '  top, bottom, left, right ← outer boundaries; result ← empty list',
  '  WHILE top ≤ bottom AND left ≤ right',
  '    FOR col FROM left TO right: APPEND matrix[top][col]',
  '    top ← top + 1',
  '    FOR row FROM top TO bottom: APPEND matrix[row][right]',
  '    right ← right − 1',
  '    IF top ≤ bottom THEN APPEND bottom row from right to left; bottom ← bottom − 1',
  '    IF left ≤ right THEN APPEND left column from bottom to top; left ← left + 1',
  '  RETURN result',
]

export const python = `def spiral_order(matrix):
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    result = []
    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            result.append(matrix[top][col])
        top += 1
        for row in range(top, bottom + 1):
            result.append(matrix[row][right])
        right -= 1
        if top <= bottom:
            for col in range(right, left - 1, -1):
                result.append(matrix[bottom][col])
            bottom -= 1
        if left <= right:
            for row in range(bottom, top - 1, -1):
                result.append(matrix[row][left])
            left += 1
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 8, 6: 10, 7: 11, 8: 13, 9: 14, 10: 18, 11: 22 }
