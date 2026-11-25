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

  const push = fields => frames.push({
    ...fields,
    top, bottom, left, right,
    visited: visited.map(cell => [...cell]),
    result: values(),
  })

  if (matrix.length === 0 || matrix[0].length === 0) {
    push({ phase: 'empty', activeLine: 2, cell: null, skipped: false, message: 'Empty matrix. Return [].' })
    push({ phase: 'done', activeLine: 11, cell: null, skipped: false, message: 'Done. 0 values.' })
    return { input: matrix, result: [], frames }
  }

  push({ phase: 'init', activeLine: 3, cell: null, skipped: false, message: `Boundaries: top ${top}, bottom ${bottom}, left ${left}, right ${right}.` })

  while (true) {
    const more = top <= bottom && left <= right
    push({ phase: 'check_while', activeLine: 4, cell: null, skipped: false, message: more ? 'The region still has a row and a column.' : 'The region is empty, so the spiral is finished.' })
    if (!more) break

    for (let col = left; col <= right; col++) {
      visited.push([top, col])
      push({ phase: 'visit_top', activeLine: 5, cell: [top, col], skipped: false, message: `Visit (${top}, ${col}) on the top row.` })
    }
    top += 1
    push({ phase: 'shrink_top', activeLine: 6, cell: null, skipped: false, message: `top moves to ${top}.` })

    for (let row = top; row <= bottom; row++) {
      visited.push([row, right])
      push({ phase: 'visit_right', activeLine: 7, cell: [row, right], skipped: false, message: `Visit (${row}, ${right}) on the right column.` })
    }
    right -= 1
    push({ phase: 'shrink_right', activeLine: 8, cell: null, skipped: false, message: `right moves to ${right}.` })

    const bottomRemains = top <= bottom
    push({ phase: 'check_bottom', activeLine: 9, cell: null, skipped: !bottomRemains, message: bottomRemains ? `top ${top} <= bottom ${bottom}, so visit the bottom row.` : `top ${top} > bottom ${bottom}, so the bottom row was already visited.` })
    if (bottomRemains) {
      for (let col = right; col >= left; col--) {
        visited.push([bottom, col])
        push({ phase: 'visit_bottom', activeLine: 9, cell: [bottom, col], skipped: false, message: `Visit (${bottom}, ${col}) on the bottom row.` })
      }
      bottom -= 1
      push({ phase: 'shrink_bottom', activeLine: 9, cell: null, skipped: false, message: `bottom moves to ${bottom}.` })
    }

    const leftRemains = left <= right
    push({ phase: 'check_left', activeLine: 10, cell: null, skipped: !leftRemains, message: leftRemains ? `left ${left} <= right ${right}, so visit the left column.` : `left ${left} > right ${right}, so the left column was already visited.` })
    if (leftRemains) {
      for (let row = bottom; row >= top; row--) {
        visited.push([row, left])
        push({ phase: 'visit_left', activeLine: 10, cell: [row, left], skipped: false, message: `Visit (${row}, ${left}) on the left column.` })
      }
      left += 1
      push({ phase: 'shrink_left', activeLine: 10, cell: null, skipped: false, message: `left moves to ${left}.` })
    }
  }

  push({ phase: 'done', activeLine: 11, cell: null, skipped: false, message: `Done. ${visited.length} values in spiral order.` })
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
